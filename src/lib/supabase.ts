import { createClient } from "@supabase/supabase-js";

// La "memoria" de Vendora (Supabase). Solo se usa en el servidor:
// la clave secreta vive en las variables de entorno (.env.local y Vercel), nunca en el código.
export function supabaseServidor() {
  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_SECRET_KEY;
  if (!url || !clave) return null;
  return createClient(url, clave, { auth: { persistSession: false, autoRefreshToken: false } });
}
