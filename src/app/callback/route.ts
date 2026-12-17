import { handleAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { after } from "next/server";
import { correoBienvenida, correoInicioSesion } from "@/lib/correo";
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
    // Correo: bienvenida si la cuenta es nueva (creada hace menos de 10 minutos); si no, aviso de inicio de sesión.
    // Se manda después de responder, así entrar no se demora.
    const nombre = user.firstName || null;
    const creada = new Date(user.createdAt).getTime();
    const nueva = Number.isFinite(creada) && Date.now() - creada < 10 * 60 * 1000;
    after(() => (nueva ? correoBienvenida(user.email, nombre) : correoInicioSesion(user.email, nombre)));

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
