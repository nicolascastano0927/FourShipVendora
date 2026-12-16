import { getWorkOS, withAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_CALENDARIO } from "@/lib/googleCalendar";

// Cerrar sesión: cierra la sesión en WorkOS, borra las cookies y SIEMPRE vuelve a la página de inicio ("/").
// No pasamos por la página de salida de WorkOS (esa mandaba a otra dirección que no era la nuestra).
export const GET = async () => {
  let sessionId: string | undefined;
  try {
    ({ sessionId } = await withAuth());
  } catch {
    sessionId = undefined;
  }
  if (sessionId) {
    try {
      await getWorkOS().userManagement.revokeSession({ sessionId });
    } catch {
      // Si WorkOS no responde, igual borramos la sesión de este navegador.
    }
  }
  const tarro = await cookies();
  const nombre = process.env.WORKOS_COOKIE_NAME || "wos-session";
  const dominio = process.env.WORKOS_COOKIE_DOMAIN;
  tarro.delete(dominio ? { name: nombre, path: "/", domain: dominio } : { name: nombre, path: "/" });
  tarro.delete(COOKIE_CALENDARIO);
  redirect("/");
};
