import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";

// Guarda y trae los datos del negocio de quien inició sesión.
// En Supabase quedan repartidos en varias tablas (negocios, productos, clientes, ventas,
// venta_productos, movimientos_inventario, gastos y mensajes). Las funciones guardar_negocio
// y leer_negocio hacen el reparto y lo juntan de nuevo, siempre con el usuario de WorkOS:
// cada negocio ve solo lo suyo.
const sinCache = { "Cache-Control": "no-store" };
const MAX_BYTES = 4_000_000;

export const GET = async () => {
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "sin sesión" }, { status: 401, headers: sinCache });
  const db = supabaseServidor();
  if (!db) return Response.json({ error: "sin conexión" }, { status: 503, headers: sinCache });

  const { data, error } = await db.rpc("leer_negocio", { p_user: user.id });
  if (error) return Response.json({ error: "no se pudo leer" }, { status: 500, headers: sinCache });
  return Response.json({ datos: data ?? null }, { headers: sinCache });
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

  const { data, error } = await db.rpc("guardar_negocio", { p_user: user.id, p_datos: datos });
  if (error) return Response.json({ error: "no se pudo guardar" }, { status: 500, headers: sinCache });
  return Response.json({ ok: true, actualizado: data }, { headers: sinCache });
};
