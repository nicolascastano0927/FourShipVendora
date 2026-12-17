import { withAuth } from "@workos-inc/authkit-nextjs";
import { empezarPrueba, verPrueba } from "@/lib/pruebas";

// Prueba gratis de 7 días: solo con sesión iniciada y una sola vez por cuenta.
// GET  → cómo va la prueba de quien inició sesión.
// POST → la empieza (si ya la usó, responde la misma; no se reinicia).
const sinCache = { "Cache-Control": "no-store" };
const fecha = (d: Date | string) => new Date(d).toISOString();

export const GET = async () => {
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "Inicia sesión para usar la prueba gratis." }, { status: 401, headers: sinCache });
  return Response.json(await verPrueba(user.id, fecha(user.createdAt)), { headers: sinCache });
};

export const POST = async () => {
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "Inicia sesión para usar la prueba gratis." }, { status: 401, headers: sinCache });
  return Response.json(await empezarPrueba(user.id, fecha(user.createdAt)), { headers: sinCache });
};
