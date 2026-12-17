import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { MAX_LLAVES, crearLlave, huellaDe } from "@/lib/llaves";
import { cookies } from "next/headers";
import { COOKIE_PLAN } from "@/lib/pagos";
import { SOLO_CRECE, nivelServidor, sinPlan } from "@/lib/planes";

// Las llaves de conexión de la IA de cada negocio (pantalla Conexiones → "Conecta tu IA").
// Solo con sesión de WorkOS, y cada negocio ve y borra solo las suyas.
// La llave se muestra UNA sola vez, al crearla. En Supabase solo queda su huella.
const sinCache = { "Cache-Control": "no-store" };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function preparar() {
  const { user } = await withAuth();
  if (!user) return { fallo: Response.json({ error: "Sin sesión" }, { status: 401, headers: sinCache }) };
  const db = supabaseServidor();
  if (!db) return { fallo: Response.json({ error: "Sin conexión" }, { status: 503, headers: sinCache }) };
  return { user, db };
}

export const GET = async () => {
  const p = await preparar();
  if (p.fallo) return p.fallo;
  const { data, error } = await p.db
    .from("llaves_ia")
    .select("id,nombre,creada,ultimo_uso")
    .eq("user_id", p.user.id)
    .order("creada", { ascending: true });
  if (error) return Response.json({ error: "No se pudo leer" }, { status: 500, headers: sinCache });
  return Response.json({ llaves: data ?? [], max: MAX_LLAVES }, { headers: sinCache });
};

export const POST = async (req: Request) => {
  const p = await preparar();
  if (p.fallo) return p.fallo;
  // Conectar tu propia IA viene solo en el plan Crece.
  if ((await nivelServidor(p.user.id, (await cookies()).get(COOKIE_PLAN)?.value)) < SOLO_CRECE) return sinPlan(sinCache);
  let nombre = "Mi IA";
  try {
    const b = await req.json();
    if (b && typeof b.nombre === "string" && b.nombre.trim()) nombre = b.nombre.trim().replace(/\s+/g, " ").slice(0, 40);
  } catch {}

  const { count } = await p.db.from("llaves_ia").select("id", { count: "exact", head: true }).eq("user_id", p.user.id);
  if ((count ?? 0) >= MAX_LLAVES)
    return Response.json({ error: `Puedes tener máximo ${MAX_LLAVES} llaves. Borra una para crear otra.` }, { status: 409, headers: sinCache });

  const llave = crearLlave();
  const { data, error } = await p.db
    .from("llaves_ia")
    .insert({ user_id: p.user.id, nombre, huella: huellaDe(llave) })
    .select("id,nombre,creada,ultimo_uso")
    .single();
  if (error) {
    const limite = /limite_llaves/.test(error.message || "");
    return Response.json(
      { error: limite ? `Puedes tener máximo ${MAX_LLAVES} llaves. Borra una para crear otra.` : "no se pudo crear" },
      { status: limite ? 409 : 500, headers: sinCache },
    );
  }
  const link = new URL(req.url).origin + "/api/mcp/" + llave;
  return Response.json({ llave: data, link }, { status: 201, headers: sinCache });
};

export const DELETE = async (req: Request) => {
  const p = await preparar();
  if (p.fallo) return p.fallo;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!UUID.test(id)) return Response.json({ error: "Llave inválida" }, { status: 400, headers: sinCache });
  const { error } = await p.db.from("llaves_ia").delete().eq("id", id).eq("user_id", p.user.id);
  if (error) return Response.json({ error: "No se pudo borrar" }, { status: 500, headers: sinCache });
  return Response.json({ ok: true }, { headers: sinCache });
};
