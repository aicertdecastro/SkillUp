import { supabase } from './supabaseClient.js';

export async function getHome() {
  const { data, error } = await supabase.rpc('get_home');
  if (error) throw error;
  return data;
}

export async function getBadgeCatalog() {
  const { data, error } = await supabase
    .from('badges')
    .select('id, name, sport_id, source, challenge_type');
  if (error) throw error;
  return data;
}

export async function updateProfile(userId, { displayName, username }) {
  const { error } = await supabase
    .from('profiles')
    .update({ display_name: displayName, username })
    .eq('id', userId);
  if (error) throw error;
}
