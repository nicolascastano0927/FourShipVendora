import { withAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import {
  COOKIE_PAGO,
  COOKIE_PLAN,
  TTL_PAGO,
  TTL_PLAN,
  type PagoPendiente,
  abrir,
  cerrar,
  opcionesCookie,
  valorPlan,
  wompi,
} from "@/lib/pagos";
import { guardarPlan } from "@/lib/planes";
import { after } from "next/server";
import { correoCompra } from "@/lib/correo";

type TransaccionWompi = {
  id: string;
  status: "APPROVED" | "DECLINED" | "VOIDED" | "ERROR" | "PENDING";
  reference: string;
  amount_in_cents: number;
  currency: string;
  payment_method_type?: string;
};

const NOMBRE_METODO: Record<string, string> = {
  CARD: "tarjeta",
  PSE: "pse",
  NEQUI: "nequi",
  BANCOLOMBIA_TRANSFER: "bancolombia",
  DAVIPLATA: "daviplata",
};

// Confirma un pago preguntándole directamente a Wompi (no se le cree al navegador).
// Solo activa el plan si la transacción está aprobada, es de esta persona y el valor coincide.
export const GET = async (request: Request) => {
  const sinCache = { "Cache-Control": "no-store" };
  const { user } = await withAuth();
  if (!user) return Response.json({ estado: "ERROR", error: "Inicia sesión." }, { status: 401, headers: sinCache });
  const w = wompi();
  if (!w) return Response.json({ estado: "ERROR", error: "El cobro no está activo." }, { status: 503, headers: sinCache });

  const id = new URL(request.url).searchParams.get("id") || "";
  if (!/^[A-Za-z0-9-]{4,80}$/.test(id)) {
    return Response.json({ estado: "ERROR", error: "Transacción no válida." }, { status: 400, headers: sinCache });
  }

  const tarro = await cookies();
  const pendiente = await abrir<PagoPendiente>(tarro.get(COOKIE_PAGO)?.value, TTL_PAGO);
  if (!pendiente || pendiente.usuario !== user.id) {
    return Response.json({ estado: "ERROR", error: "No encontramos un pago en curso." }, { status: 400, headers: sinCache });
  }

  let tx: TransaccionWompi | null = null;
  try {
    const r = await fetch(`${w.api}/transactions/${encodeURIComponent(id)}`, { cache: "no-store" });
    if (r.ok) tx = ((await r.json()) as { data: TransaccionWompi }).data;
  } catch {
    tx = null;
  }
  if (!tx) return Response.json({ estado: "ERROR", error: "No pudimos consultar el pago." }, { status: 502, headers: sinCache });

  const coincide =
    tx.reference === pendiente.referencia && tx.amount_in_cents === pendiente.centavos && tx.currency === "COP";
  if (!coincide) {
    return Response.json({ estado: "ERROR", error: "El pago no coincide con tu pedido." }, { status: 400, headers: sinCache });
  }
  if (tx.status !== "APPROVED") return Response.json({ estado: tx.status }, { headers: sinCache });

  const ahora = new Date();
  const vence = new Date(ahora);
  if (pendiente.ciclo === "anual") vence.setFullYear(vence.getFullYear() + 1);
  else vence.setMonth(vence.getMonth() + 1);
  const plan = {
    usuario: user.id,
    plan: pendiente.plan,
    ciclo: pendiente.ciclo,
    valor: valorPlan(pendiente.plan, pendiente.ciclo),
    fecha: ahora.toISOString(),
    vence: vence.getTime(),
    ref: tx.id,
    metodo: NOMBRE_METODO[tx.payment_method_type || ""] || "otro",
    modo: (w.real ? "real" : "prueba") as "real" | "prueba",
  };
  // Queda en el "libro de recibos" (Supabase), así el plan no se pierde si cambia de celular.
  // La cookie sellada queda solo como respaldo por si Supabase no responde.
  await guardarPlan(plan);
  tarro.set(COOKIE_PLAN, await cerrar(plan, TTL_PLAN), opcionesCookie(TTL_PLAN));
  tarro.delete(COOKIE_PAGO);
  // Recibo por correo (una sola vez: el pago pendiente ya se borró). Se manda después de responder.
  const para = pendiente.correo || user.email;
  const nombre = pendiente.nombre || user.firstName || null;
  after(() => correoCompra(para, { ...plan, nombre, negocio: pendiente.negocio }));
  const { usuario: _u, ...visible } = plan;
  void _u;
  return Response.json({ estado: "APPROVED", plan: visible }, { headers: sinCache });
};
