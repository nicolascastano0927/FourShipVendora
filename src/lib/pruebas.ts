import { supabaseServidor } from "@/lib/supabase";

// Prueba gratis: una sola por cuenta, guardada en el servidor (tabla pruebas_gratis en Supabase).
// Si la tabla todavía no existe o Supabase no responde, se usa la fecha en que se creó la cuenta
// (la da WorkOS y nadie la puede cambiar). Así la prueba nunca se reinicia borrando el navegador.

export const DIAS_PRUEBA = 7;
const UN_DIA = 24 * 60 * 60 * 1000;

export type Prueba = { usada: boolean; inicio: string | null; fin: string | null; activa: boolean; dias: number };

const armar = (inicio: Date | null): Prueba => {
  if (!inicio) return { usada: false, inicio: null, fin: null, activa: false, dias: DIAS_PRUEBA };
  const fin = new Date(inicio.getTime() + DIAS_PRUEBA * UN_DIA);
  return { usada: true, inicio: inicio.toISOString(), fin: fin.toISOString(), activa: Date.now() < fin.getTime(), dias: DIAS_PRUEBA };
};

// undefined = no se pudo consultar Supabase; null = nunca ha empezado la prueba.
async function leer(usuario: string): Promise<Date | null | undefined> {
  const db = supabaseServidor();
  if (!db) return undefined;
  const { data, error } = await db.from("pruebas_gratis").select("inicio").eq("user_id", usuario).maybeSingle<{ inicio: string }>();
  if (error) return undefined;
  return data ? new Date(data.inicio) : null;
}

// Cómo va la prueba de esta cuenta (no la empieza).
export async function verPrueba(usuario: string, cuentaCreada: string): Promise<Prueba> {
  const inicio = await leer(usuario);
  if (inicio === undefined) return armar(new Date(cuentaCreada)); // respaldo: desde que creó la cuenta
  return armar(inicio);
}

// Empieza la prueba si nunca la había empezado. Si ya la usó, devuelve la misma (no se reinicia).
export async function empezarPrueba(usuario: string, cuentaCreada: string): Promise<Prueba> {
  const antes = await leer(usuario);
  if (antes) return armar(antes);
  if (antes === undefined) return armar(new Date(cuentaCreada));
  const db = supabaseServidor()!;
  const { error } = await db
    .from("pruebas_gratis")
    .upsert({ user_id: usuario, inicio: new Date().toISOString() }, { onConflict: "user_id", ignoreDuplicates: true });
  if (error) return armar(new Date(cuentaCreada));
  return armar((await leer(usuario)) || new Date(cuentaCreada));
}
