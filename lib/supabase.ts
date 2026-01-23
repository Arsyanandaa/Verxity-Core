import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true, // Wajib aktif
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: 'sb-auth-token', // Pastikan nama storage konsisten
  },
});