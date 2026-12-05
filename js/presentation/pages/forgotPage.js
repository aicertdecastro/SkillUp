import * as auth from '../../business/authService.js';
import { $, showFieldErrors, showFormAlert, setBusy, decorateAuthPage } from '../components/ui.js';

decorateAuthPage();

const form = $('#forgot-form');
const button = form.querySelector('button[type="submit"]');
const sent = $('#sent');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = form.elements.email.value;

  showFormAlert(form, '');
  sent.hidden = true;
  const errors = auth.validateEmail(email);
  showFieldErrors(form, errors);
  if (Object.keys(errors).length) return;

  setBusy(button, true, 'SENDING…');
  try {
    await auth.requestPasswordReset(email, location.origin);
    sent.textContent = 'If an account uses that email, we sent a reset link. Check your inbox (and spam). The link works once and expires after 1 hour.';
    sent.hidden = false;
    setBusy(button, false);
    button.textContent = 'SEND AGAIN';
  } catch (err) {
    showFormAlert(form, auth.friendlyError(err));
    setBusy(button, false);
  }
});
