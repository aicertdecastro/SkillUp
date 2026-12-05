import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

const REMEMBER_KEY = 'skillup.remember';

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

const RECOVERY_KEY = 'skillup.recovery';

const linkHash = new URLSearchParams(location.hash.replace(/^#/, ''));
const linkQuery = new URLSearchParams(location.search);
const linkIsRecovery = linkHash.get('type') === 'recovery' || linkQuery.get('type') === 'recovery';
export const recoveryLinkToken = linkIsRecovery ? linkHash.get('access_token') : null;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { storage: sessionStore, persistSession: true, autoRefreshToken: true },
});

export const markRecovery = () => sessionStorage.setItem(RECOVERY_KEY, '1');
export const clearRecoveryFlag = () => sessionStorage.removeItem(RECOVERY_KEY);
export const hasRecoveryFlag = () => sessionStorage.getItem(RECOVERY_KEY) === '1';

supabase.auth.onAuthStateChange((event) => {
  if (event === 'PASSWORD_RECOVERY') markRecovery();
  if (event === 'SIGNED_OUT') clearRecoveryFlag();
});
