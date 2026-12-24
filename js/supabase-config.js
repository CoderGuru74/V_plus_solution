// Replace with your own Supabase Project URL and anon public key
const SUPABASE_URL = 'https://qossdejlcqdzrvbnohor.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_MHut2Y3eUbXA0JKfLSH3_Q__0SuyXKf';

window.db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);