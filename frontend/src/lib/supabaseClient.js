import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let hasWarned = false;

if (!supabaseUrl || !supabaseAnonKey) {
  if (!hasWarned) {
    hasWarned = true;
    console.warn(
      '[Mindora] Supabase auth is not configured: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is missing.'
    );
  }
}

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const AUTH_NOT_CONFIGURED_MESSAGE =
  'Authentication is not configured yet. Please try again later.';
