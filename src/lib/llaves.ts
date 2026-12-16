import { createHash, randomBytes } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";

// Llaves para conectar la IA de cada negocio (Claude, ChatGPT u otra).
// La llave es como la llave de un locker: quien la tenga puede mirar los datos de ese negocio.
// Por eso en Supabase solo guardamos su "huella" (SHA-256), nunca la llave en claro,
// y nunca la escribimos en los registros ni la mandamos a PostHog.

export const MAX_LLAVES = 5;
const FORMATO = /^vnd_[A-Za-z0-9_-]{43}$/;

export const crearLlave = () => "vnd_" + randomBytes(32).toString("base64url");
export const huellaDe = (llave: string) => createHash("sha256").update(llave).digest("hex");
export const pareceLlave = (llave: string | null | undefined): llave is string => !!llave && FORMATO.test(llave);

// Devuelve el negocio (usuario de WorkOS) dueño de la llave, o null si no existe o fue borrada.
export async function negocioDeLlave(db: SupabaseClient, llave: string): Promise<string | null> {
  if (!pareceLlave(llave)) return null;
  const huella = huellaDe(llave);
  const { data, error } = await db.from("llaves_ia").select("id,user_id").eq("huella", huella).maybeSingle();
  if (error || !data) return null;
  await db.from("llaves_ia").update({ ultimo_uso: new Date().toISOString() }).eq("id", data.id);
  return data.user_id as string;
}

// La llave puede llegar dentro del link (/api/mcp/<llave>) o en el encabezado Authorization: Bearer <llave>.
export function llaveDelEncabezado(req: Request): string | null {
  const h = req.headers.get("authorization") || "";
  const m = /^Bearer\s+(\S+)$/i.exec(h.trim());
  return m ? m[1] : null;
}
