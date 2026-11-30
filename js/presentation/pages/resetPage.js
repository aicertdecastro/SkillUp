// PRESENTATION LAYER · reset password: opened from the email link. Supabase reads the
// one-time token from the URL and logs the learner in, so we can save the new password.
import * as auth from '../../business/authService.js';
import { $, showFieldErrors, showFormAlert, setBusy, toast, decorateAuthPage } from '../components/ui.js';

decorateAuthPage();

const form = $('#reset-form');
const fields = $('#reset-fields');
const problem = $('#link-problem');
const button = form.querySelector('button[type="submit"]');

function showProblem(text) {
  $('#link-problem-text').textContent = text;
  problem.hidden = false;
  fields.hidden = true;
}

const linkError = auth.readResetLinkError(location.hash, location.search);
let ready = false;
try {
  ready = !linkError && (await auth.canResetPassword());
} catch { ready = false; }
$('#checking').hidden = true;

if (linkError) showProblem(linkError);
else if (!ready) showProblem('Open this page from the reset link in your email. If the link is old, ask for a new one.');
else {
  fields.hidden = false;
  history.replaceState(null, '', 'reset.html');   // hide the token from the address bar
  form.elements.password.focus();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!ready) return;
  const values = { password: form.elements.password.value, confirm: form.elements.confirm.value };

  showFormAlert(form, '');
  const errors = auth.validateNewPassword(values);
  showFieldErrors(form, errors);
  if (Object.keys(errors).length) return;

  setBusy(button, true, 'SAVING…');
  try {
    await auth.setNewPassword(values.password);
    toast('Password changed! Let’s play.');
    setTimeout(() => location.replace('dashboard.html'), 1200);
  } catch (err) {
    showFormAlert(form, auth.friendlyError(err));
    setBusy(button, false);
  }
});
