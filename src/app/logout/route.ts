import { signOut } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { COOKIE_CALENDARIO } from "@/lib/googleCalendar";

// Cerrar sesión: borra la sesión (y el permiso del calendario) y lleva a la landing.
export const GET = async () => {
  (await cookies()).delete(COOKIE_CALENDARIO);
  await signOut();
};
