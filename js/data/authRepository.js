import { supabase, setRememberMe, recoveryLinkToken, markRecovery, clearRecoveryFlag, hasRecoveryFlag } from './supabaseClient.js';

export async function signUp({ email, password, username, displayName }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { username, display_name: displayName } },
  });
  if (error) throw error;
  return data;
}

export async function logIn({ email, password, remember }) {
  setRememberMe(remember);
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function logOut() {
  const { error } = await supabase.auth.signOut();
  setRememberMe(false);
  if (error) throw error;
}

export async function sendPasswordReset(email, redirectTo) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) throw error;
}

export async function updatePassword(password) {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export async function isRecoverySession() {
  const session = await getSession();
  if (!session) return false;
  if (hasRecoveryFlag()) return true;
  if (recoveryLinkToken && session.access_token === recoveryLinkToken) {
    markRecovery();
    return true;
  }
  return false;
}

export function clearRecovery() {
  clearRecoveryFlag();
}

export async function isUsernameAvailable(username) {
  const { data, error } = await supabase.rpc('username_available', { p_username: username });
  if (error) throw error;
  return data;
}
