import * as authRepo from '../data/authRepository.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const USERNAME_RE = /^[a-z0-9_]{3,20}$/;
export const MIN_PASSWORD = 8;

export function friendlyError(err) {
  const msg = (err && err.message) || '';
  if (/invalid login credentials/i.test(msg)) return 'Wrong email or password. Try again!';
  if (/already registered|already been registered/i.test(msg)) return 'That email already has an account. Log in instead.';
  if (/email rate limit/i.test(msg)) return 'Too many emails sent. Wait a while, then ask for a new link.';
  if (/rate limit|for security purposes/i.test(msg)) return 'Too many tries. Wait a minute and try again.';
  if (/different from the old password/i.test(msg)) return 'Pick a new password that’s different from your old one.';
  if (/password should be|weak password/i.test(msg)) return `Use a stronger password (at least ${MIN_PASSWORD} characters).`;
  if (/auth session missing/i.test(msg)) return 'This reset link doesn’t work any more. Ask for a new one.';
  if (/failed to fetch|network/i.test(msg)) return 'Can’t reach SkillUp. Check your internet connection.';
  if (/duplicate key|23505|saving new user/i.test(msg) || err?.code === '23505') return 'That username is taken. Pick another one.';
  if (/not logged in|jwt/i.test(msg)) return 'Your login expired. Please log in again.';
  if (/finish all 5 lessons first/i.test(msg)) return 'Finish all 5 lessons to unlock the Sport Final.';
  if (/read every card first/i.test(msg)) return 'Tick every key point card first.';
  if (/already answered/i.test(msg)) return 'You already answered that one.';
  if (/answer every question first/i.test(msg)) return 'Answer every question first.';
  if (/no quiz for this sport/i.test(msg)) return 'This Sport Final isn’t ready yet. Check back soon!';
  if (/lesson not found|quiz not found|challenge not found|not finished yet/i.test(msg)) return 'We couldn’t find that. Head back to the dashboard.';
  if (/finish lesson (\d) first/i.test(msg)) return `Finish Lesson ${msg.match(/lesson (\d)/i)[1]} first to unlock this challenge.`;
  if (/pass level 1 first/i.test(msg)) return 'Pass Level 1 first to unlock Level 2.';
  if (/not ready yet/i.test(msg)) return 'This challenge is coming soon!';
  if (/try is finished/i.test(msg)) return 'This try is over. Press Reset or Try again.';
  if (/already placed/i.test(msg)) return 'That player or spot is already used.';
  if (/invalid move|invalid timing result/i.test(msg)) return 'That move didn’t count. Please try again.';
  return 'Something went wrong. Please try again.';
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email, like you@example.com.';
  if (!password) errors.password = 'Enter your password.';
  return errors;
}

export function validateSignUp({ displayName, username, email, password, confirm }) {
  const errors = {};
  if (!displayName.trim()) errors.displayName = 'Enter your name.';
  else if (displayName.trim().length > 40) errors.displayName = 'Keep your name under 40 characters.';
  if (!USERNAME_RE.test(username)) errors.username = '3–20 characters: small letters, numbers or _.';
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email, like you@example.com.';
  if (password.length < MIN_PASSWORD) errors.password = `Use at least ${MIN_PASSWORD} characters.`;
  if (confirm !== password) errors.confirm = 'Passwords don’t match.';
  return errors;
}

export async function logIn({ email, password, remember }) {
  await authRepo.logIn({ email: email.trim().toLowerCase(), password, remember });
}

export async function signUp({ displayName, username, email, password }) {
  const cleanUsername = username.trim().toLowerCase();
  if (!(await authRepo.isUsernameAvailable(cleanUsername))) {
    const err = new Error('duplicate key'); err.field = 'username'; throw err;
  }
  const data = await authRepo.signUp({
    email: email.trim().toLowerCase(),
    password,
    username: cleanUsername,
    displayName: displayName.trim(),
  });
  return { loggedIn: Boolean(data.session) };
}

export async function logOut() {
  try { await authRepo.logOut(); } finally { authRepo.clearRecovery(); }
}

export function validateEmail(email) {
  return EMAIL_RE.test(email.trim()) ? {} : { email: 'Enter a valid email, like you@example.com.' };
}

export function validateNewPassword({ password, confirm }) {
  const errors = {};
  if (password.length < MIN_PASSWORD) errors.password = `Use at least ${MIN_PASSWORD} characters.`;
  if (confirm !== password) errors.confirm = 'Passwords don’t match.';
  return errors;
}

export async function requestPasswordReset(email, siteUrl) {
  await authRepo.sendPasswordReset(email.trim().toLowerCase(), `${siteUrl}/reset.html`);
}

export async function setNewPassword(password) {
  await authRepo.updatePassword(password);
  authRepo.clearRecovery();
}

export function readResetLinkError(hash = '', search = '') {
  const p = new URLSearchParams(hash.replace(/^#/, ''));
  const q = new URLSearchParams(search);
  const code = p.get('error_code') ?? q.get('error_code') ?? p.get('error') ?? q.get('error');
  if (!code) return null;
  return /expired/i.test(code) || /expired/i.test(p.get('error_description') ?? q.get('error_description') ?? '')
    ? 'This reset link has expired. Ask for a new one.'
    : 'This reset link doesn’t work any more. Ask for a new one.';
}

export async function canResetPassword() {
  return (await isLoggedIn()) && (await authRepo.isRecoverySession());
}

export async function isLoggedIn() {
  return Boolean(await authRepo.getSession());
}
