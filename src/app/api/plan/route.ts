import { withAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { COOKIE_PLAN, TTL_PLAN, type PlanPagado, abrir } from "@/lib/pagos";

// Dice si la persona que inició sesión tiene un plan pagado y vigente (confirmado con Wompi).
export const GET = async () => {
  const sinCache = { "Cache-Control": "no-store" };
  const { user } = await withAuth();
  if (!user) return Response.json({ activo: false }, { headers: sinCache });
  const p = await abrir<PlanPagado>((await cookies()).get(COOKIE_PLAN)?.value, TTL_PLAN);
  if (!p || p.usuario !== user.id || p.vence < Date.now()) return Response.json({ activo: false }, { headers: sinCache });
  const { usuario: _u, ...visible } = p;
  void _u;
  return Response.json({ activo: true, plan: visible }, { headers: sinCache });
};
