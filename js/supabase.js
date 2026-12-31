// Creates the one connection the whole site shares.
import { createClient } from '@supabase/supabase-js';

// Vite reads .env.local and exposes only names starting with VITE_
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) throw new Error('Missing values in .env.local');

export const supabase = createClient(url, key); // export = other files can import it
