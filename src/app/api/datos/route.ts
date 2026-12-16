import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";

// Guarda y trae los datos del negocio (ventas, clientes, productos, inventario, gastos…)
// de quien inició sesión. Siempre filtra por el usuario de WorkOS: cada negocio ve solo lo suyo.
const sinCache = { "Cache-Control": "no-store" };
const MAX_BYTES = 4_000_000;

export const GET = async () => {
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "sin sesión" }, { status: 401, headers: sinCache });
  const db = supabaseServidor();
  if (!db) return Response.json({ error: "sin conexión" }, { status: 503, headers: sinCache });

  const { data, error } = await db
    .from("datos_negocio")
    .select("datos, actualizado")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) return Response.json({ error: "no se pudo leer" }, { status: 500, headers: sinCache });
  return Response.json({ datos: data?.datos ?? null, actualizado: data?.actualizado ?? null }, { headers: sinCache });
};

export const PUT = async (req: Request) => {
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "sin sesión" }, { status: 401, headers: sinCache });
  const db = supabaseServidor();
  if (!db) return Response.json({ error: "sin conexión" }, { status: 503, headers: sinCache });

  const texto = await req.text();
  if (texto.length > MAX_BYTES) return Response.json({ error: "muy grande" }, { status: 413, headers: sinCache });
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return Response.json({ error: "datos inválidos" }, { status: 400, headers: sinCache });
  }
  if (!datos || typeof datos !== "object" || Array.isArray(datos) || !("cfg" in datos))
    return Response.json({ error: "datos inválidos" }, { status: 400, headers: sinCache });

  const actualizado = new Date().toISOString();
  const { error } = await db
    .from("datos_negocio")
    .upsert({ user_id: user.id, datos, actualizado }, { onConflict: "user_id" });
  if (error) return Response.json({ error: "no se pudo guardar" }, { status: 500, headers: sinCache });
  return Response.json({ ok: true, actualizado }, { headers: sinCache });
};
