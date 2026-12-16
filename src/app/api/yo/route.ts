import { withAuth } from "@workos-inc/authkit-nextjs";

// Le dice a la app quién inició sesión (solo nombre y correo, nada más).
export const GET = async () => {
  const { user } = await withAuth();
  if (!user) return Response.json({ usuario: null }, { status: 401 });
  const nombre = [user.firstName, user.lastName].filter(Boolean).join(" ");
  return Response.json(
    { usuario: { nombre: nombre || null, correo: user.email } },
    { headers: { "Cache-Control": "no-store" } },
  );
};
