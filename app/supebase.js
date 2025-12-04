import { createClient } from '@supabase/supabase-js';

// URL e chave do seu projeto Supabase
const supabaseUrl = "https://utnxsxjfctyupcbvryxv.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV0bnhzeGpmY3R5dXBjYnZyeXh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3MTA2ODgsImV4cCI6MjA4MDI4NjY4OH0.II5ml5qxJSHM7HUI4lBrvQwWyNdMPZrNPAf06uwYLW0";

export const supabase = createClient(supabaseUrl, supabaseKey);