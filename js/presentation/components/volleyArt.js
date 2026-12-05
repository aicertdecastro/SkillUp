const LINE = 'stroke="#fff" stroke-width="0.8" fill="none"';
const NAVY = '#1b2a4a';
const OUTSIDE = '#5b8fe0';
const PANEL = '#1f64d6';

function ballSvg(x, y, r) {
  return `
    <g>
      <circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${NAVY}" stroke-width="${(r * 0.16).toFixed(2)}"/>
      <path d="M${x - r * 0.95} ${y - r * 0.2}Q${x} ${y - r * 0.15} ${x + r * 0.35} ${y - r * 0.93}" fill="none" stroke="${PANEL}" stroke-width="${(r * 0.18).toFixed(2)}"/>
      <path d="M${x + r * 0.2} ${y + r * 0.97}Q${x + r * 0.1} ${y} ${x + r * 0.95} ${y - r * 0.3}" fill="none" stroke="${PANEL}" stroke-width="${(r * 0.18).toFixed(2)}"/>
      <path d="M${x - r * 0.7} ${y + r * 0.7}Q${x - r * 0.2} ${y + r * 0.1} ${x - r * 0.95} ${y - r * 0.2}" fill="none" stroke="${NAVY}" stroke-width="${(r * 0.1).toFixed(2)}"/>
    </g>`;
}

export function zonesCourt() {
  return `
    <svg class="court-svg" viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="100" height="80" fill="var(--court, #f2a93b)"/>
      <rect x="3" y="11" width="94" height="67" ${LINE}/>
      <path d="M3 45h94" ${LINE}/>
      <path d="M34.3 11v67M65.7 11v67" stroke="#fff" stroke-width="0.5" stroke-dasharray="2 2" fill="none"/>
      <rect x="0" y="0" width="100" height="10" fill="${NAVY}"/>
      <path d="M0 3.3h100M0 6.6h100" stroke="#fff" stroke-width="0.25" opacity=".5"/>
      <text x="50" y="7" text-anchor="middle" font-size="5.5" font-weight="900" fill="#fff" font-family="Nunito, sans-serif" letter-spacing="1">NET</text>
    </svg>`;
}

export function lineView() {
  return `
    <svg class="court-svg" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="50" height="60" fill="var(--court, #f2a93b)"/>
      <rect x="50" y="0" width="50" height="60" fill="${OUTSIDE}"/>
      <rect x="47.5" y="0" width="4.5" height="60" fill="#fff"/>
      <text class="svg-wide" x="24" y="10" text-anchor="middle" font-size="3.3" font-weight="900" fill="${NAVY}" font-family="Nunito, sans-serif" letter-spacing=".3">INSIDE THE COURT</text>
      <text class="svg-narrow" x="24" y="9" text-anchor="middle" font-size="3.3" font-weight="900" fill="${NAVY}" font-family="Nunito, sans-serif" letter-spacing=".3"><tspan x="24">INSIDE</tspan><tspan x="24" dy="5">THE COURT</tspan></text>
      <text class="svg-lg" x="76" y="10" text-anchor="middle" font-size="3.3" font-weight="900" fill="#fff" font-family="Nunito, sans-serif" letter-spacing=".3">OUTSIDE</text>
      <ellipse cx="54" cy="46" rx="7.5" ry="1.8" fill="${NAVY}" opacity=".25"/>
      ${ballSvg(54, 38, 7.5)}
    </svg>`;
}

export function netView(players = []) {
  const toucher = players.find((p) => p.touch === 'net');
  const flash = toucher ? `
      <g stroke="#d93b3b" stroke-width="0.9" stroke-linecap="round">
        ${[[-5, -3], [5, -3], [-6, 1], [6, 1], [0, -5]].map(([dx, dy]) => `<path d="M${toucher.x + dx * 0.4} ${30 + dy * 0.4}l${dx * 0.6} ${dy * 0.6}"/>`).join('')}
      </g>
      <path d="M${toucher.x} ${toucher.y * 0.6}L${toucher.x} 31.5" stroke="${NAVY}" stroke-width="1" stroke-linecap="round"/>` : '';
  return `
    <svg class="court-svg" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="100" height="60" fill="${OUTSIDE}"/>
      <rect x="5" y="3" width="90" height="54" fill="var(--court, #f2a93b)" ${LINE}/>
      <path d="M5 21h90M5 39h90" stroke="#fff" stroke-width="0.5" stroke-dasharray="2 2" fill="none"/>
      <rect x="0" y="28.6" width="100" height="2.8" fill="${NAVY}"/>
      <path d="M0 30h100" stroke="#fff" stroke-width="0.25" opacity=".6"/>
      <text class="svg-lg" x="3" y="27.4" font-size="3.2" font-weight="900" fill="${NAVY}" font-family="Nunito, sans-serif">NET</text>
      ${flash}
    </svg>`;
}

export function playCourt() {
  return `
    <svg class="court-svg" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="100" height="60" fill="${OUTSIDE}"/>
      <rect x="8" y="5" width="84" height="50" fill="var(--court, #f2a93b)" ${LINE}/>
      <path d="M36 5v50M64 5v50" stroke="#fff" stroke-width="0.5" stroke-dasharray="2 2" fill="none"/>
      <rect x="49" y="1" width="2" height="58" fill="${NAVY}"/>
    </svg>`;
}

export const SERVE = { netX: 62, netTop: 24, floorY: 58, endLineX: 94, ballR: 3.2 };
const BALL = { x: 28.5, y: 36.5 };
const SHOULDER = { x: 18, y: 28 };

export function handPos() {
  return { ...BALL };
}

export function server(lift = 0, ball = null) {
  const rad = ((200 + lift * 224) * Math.PI) / 180;
  const fx = SHOULDER.x + Math.cos(rad) * 13;
  const fy = SHOULDER.y - Math.sin(rad) * 13;
  const b = ball ?? BALL;
  return `
    <svg viewBox="0 0 100 70" overflow="visible" style="overflow:visible" aria-hidden="true">
      <rect x="-200" y="${SERVE.floorY}" width="500" height="12" fill="var(--court, #f2a93b)"/>
      <path d="M${SERVE.endLineX} ${SERVE.floorY}v2.5" stroke="#fff" stroke-width="1.2"/>
      <path d="M${SERVE.netX} ${SERVE.floorY}V${SERVE.netTop}" stroke="${NAVY}" stroke-width="1"/>
      <rect x="${SERVE.netX - 1.2}" y="${SERVE.netTop}" width="2.4" height="13" fill="#fff" stroke="${NAVY}" stroke-width=".5"/>
      <path d="M${SERVE.netX - 1.2} ${SERVE.netTop + 4.3}h2.4M${SERVE.netX - 1.2} ${SERVE.netTop + 8.6}h2.4" stroke="${NAVY}" stroke-width=".3"/>
      <rect x="${SERVE.netX - 1.6}" y="${SERVE.netTop - 0.6}" width="3.2" height="1.4" fill="#fff" stroke="${NAVY}" stroke-width=".4"/>
      <circle cx="18" cy="18" r="5" fill="#fff" stroke="${NAVY}" stroke-width="1.4"/>
      <path d="M18 23v18M18 41l-5 17M18 41l6 17" fill="none" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>
      <path d="M18 28L25.5 38.5" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>
      ${ballSvg(b.x, b.y, SERVE.ballR)}
      <path d="M${SHOULDER.x} ${SHOULDER.y}L${fx.toFixed(1)} ${fy.toFixed(1)}" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="1.6" fill="${NAVY}"/>
    </svg>`;
}

const FLOOR = SERVE.floorY - SERVE.ballR;
const SHOTS = {
  hit: [
    { to: { x: 84, y: FLOOR }, peak: 34, d: 0.75 },
    { to: { x: 91, y: FLOOR }, peak: 4, d: 0.25 },
  ],
  early: [
    { to: { x: SERVE.netX - 1.2 - SERVE.ballR, y: 30 }, peak: 5, d: 0.45 },
    { to: { x: 55, y: FLOOR }, peak: 0, d: 0.3 },
    { to: { x: 51, y: FLOOR }, peak: 2.5, d: 0.25 },
  ],
  late: [
    { to: { x: 97, y: FLOOR }, peak: 40, d: 0.8 },
    { to: { x: 104, y: FLOOR }, peak: 4, d: 0.2 },
  ],
};

const arc = (a, b, peak, u) => ({
  x: a.x + (b.x - a.x) * u,
  y: a.y + (b.y - a.y) * u - 4 * peak * u * (1 - u),
});

export function ballAt(grade, from, t) {
  const legs = SHOTS[grade] ?? SHOTS.late;
  let start = from;
  let left = Math.min(Math.max(t, 0), 1);
  for (const leg of legs) {
    if (left <= leg.d) return arc(start, leg.to, leg.peak, left / leg.d);
    left -= leg.d;
    start = leg.to;
  }
  return { ...start };
}
