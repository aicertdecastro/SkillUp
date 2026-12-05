export const $ = (sel, root = document) => root.querySelector(sel);

export function esc(text) {
  return String(text ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

export function richText(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}

export function practiceBanner(text) {
  return text ? `<p class="practice-banner" role="note">${esc(text)}</p>` : '';
}

export function toast(message) {
  let el = $('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2600);
}

export function showFieldErrors(form, errors) {
  form.querySelectorAll('.field').forEach((field) => {
    const input = field.querySelector('input');
    const out = field.querySelector('.error');
    const msg = input && errors[input.name];
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (out) out.textContent = msg || '';
  });
  const first = form.querySelector('[aria-invalid="true"]');
  if (first) first.focus();
}

export function showFormAlert(form, message) {
  const box = form.querySelector('.form-alert');
  box.textContent = message || '';
  box.hidden = !message;
}

export function setBusy(button, busy, busyText) {
  if (busy) { button.dataset.label = button.textContent; button.textContent = busyText; }
  else if (button.dataset.label) button.textContent = button.dataset.label;
  button.disabled = busy;
}

export function wireComingSoon(root = document) {
  root.addEventListener('click', (e) => {
    const link = e.target.closest('.soon');
    if (!link) return;
    e.preventDefault();
    toast('Coming soon! This part is still being built.');
  });
}

export function decorateAuthPage() {
  for (const name of ['basketball', 'trophy', 'soccer', 'volleyball']) {
    const img = document.createElement('img');
    img.className = `deco deco--${name}`;
    img.src = `assets/img/deco-${name}.png`;
    img.alt = '';
    document.querySelector('.auth').append(img);
  }
}
