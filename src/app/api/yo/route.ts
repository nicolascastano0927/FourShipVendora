import { withAuth } from "@workos-inc/authkit-nextjs";

// Le dice a la app quién inició sesión: nombre y correo (para el saludo) y el id interno
// (lo único que se usa en las métricas de PostHog, nunca el nombre ni el correo).
export const GET = async () => {
  const { user } = await withAuth();
  if (!user) return Response.json({ usuario: null }, { status: 401 });
  const nombre = [user.firstName, user.lastName].filter(Boolean).join(" ");
  return Response.json(
    { usuario: { id: user.id, nombre: nombre || null, correo: user.email } },
    { headers: { "Cache-Control": "no-store" } },
  );
};
