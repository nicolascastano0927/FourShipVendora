import { withAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { COOKIE_PLAN, TTL_PLAN, type PlanPagado, abrir, wompi } from "@/lib/pagos";
import { guardarPlan, planVigente } from "@/lib/planes";

// Dice si la persona que inició sesión tiene un plan pagado y vigente.
// Primero mira el "libro de recibos" en Supabase (sirve en cualquier celular o computador).
// La cookie sellada del navegador queda solo como respaldo: si tiene un plan que Supabase
// no tenía (por ejemplo, Supabase no respondió al pagar), se guarda en Supabase.
export const GET = async () => {
  const sinCache = { "Cache-Control": "no-store" };
  const { user } = await withAuth();
  if (!user) return Response.json({ activo: false }, { headers: sinCache });

  let p: PlanPagado | null | undefined = await planVigente(user.id);
  if (!p) {
    const respaldo = await abrir<PlanPagado>((await cookies()).get(COOKIE_PLAN)?.value, TTL_PLAN);
    if (respaldo && respaldo.usuario === user.id && respaldo.vence > Date.now()) {
      if (p === null) await guardarPlan({ ...respaldo, modo: respaldo.modo ?? (wompi()?.real ? "real" : "prueba") });
      p = respaldo;
    }
  }
  if (!p) return Response.json({ activo: false }, { headers: sinCache });
  const { usuario: _u, ...visible } = p;
  void _u;
  return Response.json({ activo: true, plan: visible }, { headers: sinCache });
};
