// ─── Supabase Configuration ──────────────────────────────────────────────────
const SUPABASE_URL = 'https://zfdfidqimbqzdivftljy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_QQpGCQHRXZ3E3kDmoo-Q9w_b8HKjWFR';

// Initialize Supabase client (using `sb` to avoid conflict with window.supabase CDN object)
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
