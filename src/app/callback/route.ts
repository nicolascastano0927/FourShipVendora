import { handleAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import {
  COOKIE_CALENDARIO,
  COOKIE_MOTIVO,
  PERMISO_CALENDARIO,
  cerrarPermiso,
  opcionesCookie,
} from "@/lib/googleCalendar";

// Puerta de regreso: WorkOS devuelve aquí a la persona después de iniciar sesión y la lleva a la app (/app).
// Si entró con Google y dio permiso para ver su calendario, lo guardamos en una cookie con candado.
// Si no, anotamos por qué (sin datos personales) para que la app diga qué falta.
export const GET = handleAuth({
  returnPathname: "/app",
  onSuccess: async ({ user, oauthTokens, authenticationMethod }) => {
    const tarro = await cookies();
    const anotar = (motivo: string) => {
      tarro.set(COOKIE_MOTIVO, motivo, opcionesCookie);
    };

    if (authenticationMethod && authenticationMethod !== "GoogleOAuth") {
      anotar("no-google");
      return;
    }
    if (!oauthTokens?.accessToken) {
      anotar("sin-tokens");
      return;
    }
    if (oauthTokens.scopes?.length && !oauthTokens.scopes.includes(PERMISO_CALENDARIO)) {
      anotar("sin-permiso");
      return;
    }

    // WorkOS puede mandar la hora de vencimiento en segundos o en milisegundos.
    const v = oauthTokens.expiresAt;
    const vence = v ? (v < 1e12 ? v * 1000 : v) : Date.now() + 55 * 60 * 1000;
    const sellado = await cerrarPermiso({
      usuario: user.id,
      accessToken: oauthTokens.accessToken,
      refreshToken: oauthTokens.refreshToken || undefined,
      vence,
    });
    tarro.set(COOKIE_CALENDARIO, sellado, opcionesCookie);
    tarro.delete(COOKIE_MOTIVO);
  },
});
