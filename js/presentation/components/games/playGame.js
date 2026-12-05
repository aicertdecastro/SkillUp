// PRESENTATION LAYER · Choose your play: press START, then pick the best play before time runs out.
// The server starts its clock on START and checks both the answer and the time.
import * as ch from '../../../business/challengeService.js';
import * as auth from '../../../business/authService.js';
import { artFor } from '../sportArt.js';
import { esc, toast } from '../ui.js';
import { howToBox, statusBar, showStatus, hideStatus, keyBox, pos } from './common.js';
import { playCorrect, playWrong, playCelebrate } from '../sound.js';

export function mount(root, C) {
  const L = C.level;
  const c = L.content;
  const seconds = Number(L.settings.seconds);

  let attemptId = null;
  let left = seconds;
  let timer = 0;
  let state = 'idle';                     // idle → running → done
  let busy = false;

  root.innerHTML = `
    <div class="ch-grid">
      <section class="ch-main">
        <div class="play-head">
          <h1>${esc(L.heading)}</h1>
          <span class="clock" id="clock" aria-live="off">${seconds} s</span>
        </div>
        <p class="ch-sub">${esc(c.scenario)}</p>
        <button type="button" class="start-btn start-btn--main" data-start>START!</button>
        <div class="court court--side">
          ${artFor(C.sportId).play(c)}
          <div>${c.pieces.map((p) => `
            <span class="piece piece--${esc(p.kind)}" style="${pos(p.x, p.y)}">${esc(p.label)}${p.kind === 'you' ? '<i class="ball" aria-hidden="true"></i>' : ''}
              ${p.tag || p.open ? `<em class="open-tag">${esc(p.tag ?? 'OPEN')}</em>` : ''}</span>`).join('')}
          </div>
        </div>
        <div class="options" id="options">
          ${c.options.map((o, i) => `<button type="button" class="option" data-choice="${i}" aria-disabled="true">${esc(o)}</button>`).join('')}
        </div>
        ${statusBar()}
      </section>
      <aside class="ch-side">
        ${howToBox(C.howTo)}
        <button type="button" class="start-btn start-btn--side" data-start>START!</button>
        <section class="ch-box">
          <h2>Smart play tips</h2>
          <ul class="reminders">${(c.tips ?? []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </section>
        ${keyBox([['you', 'You (with the ball)'], ['mate', 'Teammate'], ['opp', 'Opponent'], ...(c.pieces.some((p) => p.kind === 'gk') ? [['gk', 'Goalkeeper']] : [])])}
      </aside>
    </div>`;

  const $ = (q) => root.querySelector(q);
  const status = $('#status');
  const options = () => root.querySelectorAll('[data-choice]');
  // START is in the sidebar on desktop and in the main card (above the court) at <= 1094 px;
  // CSS shows one of the two, and both always share the same state.
  const startBtns = root.querySelectorAll('[data-start]');
  const setStartDisabled = (on) => startBtns.forEach((b) => { b.disabled = on; });

  // aria-disabled, not disabled: an idle tap still reaches the click handler and gets a hint.
  function setOptions(on) { options().forEach((b) => b.setAttribute('aria-disabled', String(!on))); }
  function nudgeStart() {
    toast('Press START first!');
    startBtns.forEach((btn) => {
      btn.classList.remove('is-nudge');
      void btn.offsetWidth;                // restart the pulse on every tap
      btn.classList.add('is-nudge');
    });
  }
  // One column (<= 1094 px): bring the clock, court and answers on screen together;
  // if they don't all fit, at least the court and the answers. Smallest scroll that does it.
  function revealPlay() {
    if (!matchMedia('(max-width: 1094px)').matches) return;
    const head = $('.play-head').getBoundingClientRect();
    const court = $('.court').getBoundingClientRect();
    const opts = $('#options').getBoundingClientRect();
    const room = innerHeight - 24;
    const top = opts.bottom - head.top <= room ? head.top : court.top;
    let dy = Math.max(0, opts.bottom - (innerHeight - 12));   // answers' bottom edge on screen…
    if (top - dy < 12) dy = top - 12;                         // …without pushing the top part off
    if (Math.abs(dy) < 2) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollBy({ top: dy, behavior: reduce ? 'auto' : 'smooth' });
  }
  function showClock() { $('#clock').textContent = `${Math.max(left, 0)} s`; $('#clock').classList.toggle('is-low', left <= 2); }

  async function start() {
    if (busy || state === 'running') return;
    revealPlay();
    busy = true;
    try {
      attemptId = (await ch.startTry(L.id, true)).attempt_id;   // the server's clock starts now
      state = 'running';
      left = seconds;
      hideStatus(status);
      options().forEach((b) => b.classList.remove('is-right', 'is-wrong'));
      setOptions(true);
      setStartDisabled(true);
      showClock();
      timer = setInterval(() => {
        left -= 1;
        showClock();
        if (left <= 0) choose(null);
      }, 1000);
    } catch (err) {
      toast(auth.friendlyError(err));
    } finally {
      busy = false;
    }
  }

  async function choose(choice) {
    if (state !== 'running' || busy) return;
    busy = true;
    clearInterval(timer);
    setOptions(false);
    try {
      const r = await ch.pick(attemptId, { choice });
      state = 'done';
      const btn = choice == null ? null : root.querySelector(`[data-choice="${choice}"]`);
      btn?.classList.add(r.correct ? 'is-right' : 'is-wrong');
      if (r.correct) {
        playCorrect(); playCelebrate();
        showStatus(status, { tone: 'pass', title: `Great choice!${r.points_awarded ? ` +${r.points_awarded} pts` : ''}`, text: r.why ?? '', resultHref: r.resultHref, retry: true });
      } else if (r.late) {
        playWrong();
        showStatus(status, { tone: 'fail', title: 'Time’s up!', text: 'Read the play and pick faster next time.', resultHref: r.resultHref, retry: true });
      } else {
        playWrong();
        showStatus(status, { tone: 'fail', title: 'Not the best play.', text: r.why ?? '', resultHref: r.resultHref, retry: true });
      }
    } catch (err) {
      toast(auth.friendlyError(err));
      state = 'done';
    } finally {
      setStartDisabled(false);
      busy = false;
    }
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-start], [data-retry]')) return start();
    const o = e.target.closest('[data-choice]');
    if (!o) return;
    if (state !== 'running') return nudgeStart();     // idle: before START or after an answer
    choose(Number(o.dataset.choice));                  // choose() also checks state === 'running'
  });
  startBtns.forEach((b) => b.addEventListener('animationend', () => b.classList.remove('is-nudge')));

  return { destroy() { clearInterval(timer); } };
}
