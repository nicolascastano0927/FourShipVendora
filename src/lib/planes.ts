import { TTL_PLAN, abrir, esCiclo, esPlan, wompi, type PlanPagado } from "@/lib/pagos";
import { supabaseServidor } from "@/lib/supabase";

// El "libro de recibos" de Vendora en Supabase (tabla planes_pagados).
// Solo el servidor lo lee y lo escribe. Nunca guarda datos de tarjetas ni de bancos.

type Fila = {
  user_id: string;
  plan: string;
  ciclo: string;
  valor: number;
  pagado: string;
  vence: string;
  ref_wompi: string;
  metodo: string | null;
  modo: string;
};

// Guarda un pago aprobado. Si esa referencia de Wompi ya estaba, no la repite.
// Devuelve true si quedó guardado (o ya estaba), false si Supabase no está disponible.
export async function guardarPlan(p: PlanPagado): Promise<boolean> {
  const db = supabaseServidor();
  if (!db) return false;
  const { error } = await db.from("planes_pagados").upsert(
    {
      user_id: p.usuario,
      plan: p.plan,
      ciclo: p.ciclo,
      valor: p.valor,
      pagado: p.fecha,
      vence: new Date(p.vence).toISOString(),
      ref_wompi: p.ref,
      metodo: p.metodo,
      modo: p.modo === "real" ? "real" : "prueba",
    },
    { onConflict: "ref_wompi", ignoreDuplicates: true },
  );
  if (error) {
    console.error("No se pudo guardar el plan en Supabase:", error.message);
    return false;
  }
  return true;
}

// El plan vigente de una persona: el último que todavía no ha vencido.
// undefined = Supabase no respondió (se puede usar el respaldo); null = no tiene plan vigente.
export async function planVigente(usuario: string): Promise<PlanPagado | null | undefined> {
  const db = supabaseServidor();
  if (!db) return undefined;
  const { data, error } = await db
    .from("planes_pagados")
    .select("user_id, plan, ciclo, valor, pagado, vence, ref_wompi, metodo, modo")
    .eq("user_id", usuario)
    .gt("vence", new Date().toISOString())
    .order("vence", { ascending: false })
    .limit(1)
    .maybeSingle<Fila>();
  if (error) {
    console.error("No se pudo leer el plan en Supabase:", error.message);
    return undefined;
  }
  if (!data || !esPlan(data.plan) || !esCiclo(data.ciclo)) return null;
  return {
    usuario: data.user_id,
    plan: data.plan,
    ciclo: data.ciclo,
    valor: Number(data.valor),
    fecha: new Date(data.pagado).toISOString(),
    vence: new Date(data.vence).getTime(),
    ref: data.ref_wompi,
    metodo: data.metodo || "otro",
    modo: data.modo === "real" ? "real" : "prueba",
  };
}

// ---------- qué trae cada plan (el servidor también lo revisa) ----------
// 1 Emprende · 2 Negocio · 3 Crece (todo). Debe coincidir con NIV en public/vendora.html.
export const NIVEL = { emprende: 1, negocio: 2, crece: 3 } as const;
export const SOLO_CRECE = 3; // tu propia IA conectada y Google Calendar

// Nivel del plan vigente de una persona (0 = sin plan).
// Mientras el cobro con Wompi esté apagado (modo de prueba), los pagos solo se simulan en el
// navegador y no quedan en el servidor: ahí la app es la que decide y el servidor no bloquea.
export async function nivelServidor(usuario: string, cookiePlan?: string): Promise<number> {
  if (!wompi()) return SOLO_CRECE;
  let p: PlanPagado | null | undefined = await planVigente(usuario);
  if (!p && cookiePlan) {
    const r = await abrir<PlanPagado>(cookiePlan, TTL_PLAN);
    if (r && r.usuario === usuario && r.vence > Date.now()) p = r;
  }
  return p ? NIVEL[p.plan] : 0;
}

export const sinPlan = (headers: HeadersInit) =>
  Response.json({ error: "Esto viene en el plan Crece. Mejora tu plan para usarlo.", plan: "crece" }, { status: 403, headers });
