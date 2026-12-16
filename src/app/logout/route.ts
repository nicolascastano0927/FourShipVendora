import { signOut } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { COOKIE_CALENDARIO } from "@/lib/googleCalendar";

// Cerrar sesión: borra la sesión (y el permiso del calendario) y vuelve a la página de bienvenida ("/").
// Ojo: en WorkOS esa dirección tiene que estar en la lista de redirecciones de cierre de sesión.
export const GET = async (request: Request) => {
  (await cookies()).delete(COOKIE_CALENDARIO);
  await signOut({ returnTo: new URL("/", request.url).toString() });
};
