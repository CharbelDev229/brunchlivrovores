import { createClient } from "@supabase/supabase-js";

import { SUPABASE_CONFIG } from "@/constants";

const supabaseUrl = SUPABASE_CONFIG.URL;
const supabaseAnonKey = SUPABASE_CONFIG.ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Les variables d'environnement Supabase sont manquantes.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
