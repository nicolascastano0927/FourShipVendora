import { withAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { COOKIE_PLAN } from "@/lib/pagos";
import { SOLO_CRECE, nivelServidor, sinPlan } from "@/lib/planes";
import { COOKIE_CALENDARIO, COOKIE_MOTIVO, abrirPermiso, cerrarPermiso, opcionesCookie, renovarPermiso } from "@/lib/googleCalendar";

// Trae los eventos de los próximos 7 días del Google Calendar de quien inició sesión.
// Solo LEE: no crea, no cambia y no borra nada. Solo devuelve fecha, hora, nombre y lugar.
type EventoGoogle = {
  id: string;
  status?: string;
  summary?: string;
  location?: string;
  htmlLink?: string;
  start?: { date?: string; dateTime?: string };
  end?: { date?: string; dateTime?: string };
};

const sinCache = { "Cache-Control": "no-store" };

export const GET = async () => {
  const { user } = await withAuth();
  if (!user) return Response.json({ vinculado: false }, { status: 401, headers: sinCache });

  const tarro = await cookies();
  // Tu agenda de Google Calendar viene solo en el plan Crece.
  if ((await nivelServidor(user.id, tarro.get(COOKIE_PLAN)?.value)) < SOLO_CRECE) return sinPlan(sinCache);
  let permiso = await abrirPermiso(tarro.get(COOKIE_CALENDARIO)?.value);
  if (!permiso || permiso.usuario !== user.id)
    return Response.json({ vinculado: false, motivo: tarro.get(COOKIE_MOTIVO)?.value || null }, { headers: sinCache });

  if (Date.now() > permiso.vence - 60_000) {
    const nuevo = await renovarPermiso(permiso);
    if (!nuevo) return Response.json({ vinculado: false, vencido: true }, { headers: sinCache });
    permiso = nuevo;
    tarro.set(COOKIE_CALENDARIO, await cerrarPermiso(permiso), opcionesCookie);
  }

  const desde = new Date();
  desde.setHours(0, 0, 0, 0);
  const hasta = new Date(desde.getTime() + 8 * 24 * 60 * 60 * 1000);
  const url = new URL("https://www.googleapis.com/calendar/v3/calendars/primary/events");
  url.search = new URLSearchParams({
    timeMin: desde.toISOString(),
    timeMax: hasta.toISOString(),
    singleEvents: "true",
    orderBy: "startTime",
    maxResults: "50",
  }).toString();

  const r = await fetch(url, { headers: { Authorization: `Bearer ${permiso.accessToken}` }, cache: "no-store" });
  if (r.status === 401 || r.status === 403) {
    tarro.delete(COOKIE_CALENDARIO);
    return Response.json({ vinculado: false, vencido: true }, { headers: sinCache });
  }
  if (!r.ok) return Response.json({ vinculado: true, error: true, eventos: [] }, { headers: sinCache });

  const d = (await r.json()) as { items?: EventoGoogle[] };
  const eventos = (d.items ?? [])
    .filter((e) => e.status !== "cancelled")
    .map((e) => ({
      id: e.id,
      titulo: e.summary || "(Sin título)",
      inicio: e.start?.dateTime || e.start?.date || "",
      fin: e.end?.dateTime || e.end?.date || "",
      todoElDia: !e.start?.dateTime,
      lugar: e.location || "",
      enlace: e.htmlLink || "",
    }));
  return Response.json({ vinculado: true, eventos }, { headers: sinCache });
};
