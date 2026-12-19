import { createBrowserClient } from "@supabase/ssr";

// Les deux valeurs viennent du fichier .env.local (voir .env.example).
// Elles sont publiques par conception : la sécurité vient des règles de la base de données.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(url && anonKey);
}

export function getSupabase() {
  if (!url || !anonKey) {
    throw new Error("Supabase n'est pas configuré (.env.local manquant).");
  }
  return createBrowserClient(url, anonKey);
}
