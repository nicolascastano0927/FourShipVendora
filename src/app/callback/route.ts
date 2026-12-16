import { handleAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { COOKIE_CALENDARIO, PERMISO_CALENDARIO, cerrarPermiso, opcionesCookie } from "@/lib/googleCalendar";

// Puerta de regreso: WorkOS devuelve aquí a la persona después de iniciar sesión.
// Si entró con Google y dio permiso para ver su calendario, lo guardamos en una cookie con candado.
export const GET = handleAuth({
  returnPathname: "/",
  onSuccess: async ({ user, oauthTokens }) => {
    if (!oauthTokens?.accessToken) return;
    if (oauthTokens.scopes?.length && !oauthTokens.scopes.includes(PERMISO_CALENDARIO)) return;
    // WorkOS puede mandar la hora de vencimiento en segundos o en milisegundos.
    const v = oauthTokens.expiresAt;
    const vence = v ? (v < 1e12 ? v * 1000 : v) : Date.now() + 55 * 60 * 1000;
    const sellado = await cerrarPermiso({
      usuario: user.id,
      accessToken: oauthTokens.accessToken,
      refreshToken: oauthTokens.refreshToken || undefined,
      vence,
    });
    (await cookies()).set(COOKIE_CALENDARIO, sellado, opcionesCookie);
  },
});
