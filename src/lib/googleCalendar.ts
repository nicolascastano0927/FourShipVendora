import { sealData, unsealData } from "iron-session";

// El permiso de Google Calendar se guarda en una cookie cerrada con candado
// (nadie la puede leer ni cambiar desde el navegador). Solo se usa en el servidor.
export const COOKIE_CALENDARIO = "vd-gcal";
// Por qué no se pudo vincular (no-google, sin-tokens, sin-permiso). No guarda datos personales.
export const COOKIE_MOTIVO = "vd-gcal-motivo";
export const PERMISO_CALENDARIO = "https://www.googleapis.com/auth/calendar.readonly";
const TREINTA_DIAS = 60 * 60 * 24 * 30;

export type PermisoCalendario = {
  usuario: string; // id de WorkOS de quien dio el permiso
  accessToken: string;
  refreshToken?: string;
  vence: number; // milisegundos
};

function clave() {
  const c = process.env.WORKOS_COOKIE_PASSWORD;
  if (!c || c.length < 32) throw new Error("Falta WORKOS_COOKIE_PASSWORD");
  return c;
}

export async function cerrarPermiso(p: PermisoCalendario) {
  return sealData(p, { password: clave(), ttl: TREINTA_DIAS });
}

export async function abrirPermiso(sellado: string | undefined): Promise<PermisoCalendario | null> {
  if (!sellado) return null;
  try {
    const p = await unsealData<PermisoCalendario>(sellado, { password: clave(), ttl: TREINTA_DIAS });
    return p && p.accessToken ? p : null;
  } catch {
    return null;
  }
}

export const opcionesCookie = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: TREINTA_DIAS,
};

// Si el permiso venció (dura una hora), pide uno nuevo a Google.
// Solo funciona si en Vercel están GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET.
export async function renovarPermiso(p: PermisoCalendario): Promise<PermisoCalendario | null> {
  const id = process.env.GOOGLE_CLIENT_ID;
  const secreto = process.env.GOOGLE_CLIENT_SECRET;
  if (!p.refreshToken || !id || !secreto) return null;
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: id,
      client_secret: secreto,
      refresh_token: p.refreshToken,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  if (!r.ok) return null;
  const d = (await r.json()) as { access_token?: string; expires_in?: number; refresh_token?: string };
  if (!d.access_token) return null;
  return {
    ...p,
    accessToken: d.access_token,
    refreshToken: d.refresh_token || p.refreshToken,
    vence: Date.now() + (d.expires_in ?? 3600) * 1000,
  };
}
