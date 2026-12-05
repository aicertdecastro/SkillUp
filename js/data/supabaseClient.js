// DATA LAYER · the single Supabase connection used by every repository.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

const REMEMBER_KEY = 'skillup.remember';

// "Keep me logged in":
//   checked   → login is saved in localStorage (survives closing the browser)
//   unchecked → login is saved in sessionStorage (ends when the tab/browser closes)
const sessionStore = {
  getItem: (key) => localStorage.getItem(key) ?? sessionStorage.getItem(key),
  setItem: (key, value) => {
    const remember = localStorage.getItem(REMEMBER_KEY) === '1';
    (remember ? localStorage : sessionStorage).setItem(key, value);
    (remember ? sessionStorage : localStorage).removeItem(key);
  },
  removeItem: (key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  },
};

export function setRememberMe(remember) {
  if (remember) localStorage.setItem(REMEMBER_KEY, '1');
  else localStorage.removeItem(REMEMBER_KEY);
}

// ---- reset-password links
// reset.html may only change the password in a tab that was opened from the reset email.
// The flag lives in sessionStorage, so it belongs to that one tab and ends when it closes.
const RECOVERY_KEY = 'skillup.recovery';

// Read the link once, before Supabase reads it and cleans the address bar.
// The link looks like reset.html#access_token=…&refresh_token=…&type=recovery
const linkHash = new URLSearchParams(location.hash.replace(/^#/, ''));
const linkQuery = new URLSearchParams(location.search);
const linkIsRecovery = linkHash.get('type') === 'recovery' || linkQuery.get('type') === 'recovery';
// The URL alone could be typed by anyone, so it only counts together with the token the
// link carries: authRepository checks that the session really is the one made from it.
export const recoveryLinkToken = linkIsRecovery ? linkHash.get('access_token') : null;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { storage: sessionStore, persistSession: true, autoRefreshToken: true },
});

export const markRecovery = () => sessionStorage.setItem(RECOVERY_KEY, '1');
export const clearRecoveryFlag = () => sessionStorage.removeItem(RECOVERY_KEY);
export const hasRecoveryFlag = () => sessionStorage.getItem(RECOVERY_KEY) === '1';

// Registered right away (same module, synchronously) so it catches the PASSWORD_RECOVERY
// event Supabase fires while it turns the email link into a session.
supabase.auth.onAuthStateChange((event) => {
  if (event === 'PASSWORD_RECOVERY') markRecovery();
  if (event === 'SIGNED_OUT') clearRecoveryFlag();
});
