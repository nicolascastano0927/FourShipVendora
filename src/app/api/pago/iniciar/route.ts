import { withAuth } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { randomBytes } from "crypto";
import { correoValido } from "@/lib/correo";
import { COOKIE_PAGO, TTL_PAGO, cerrar, esCiclo, esPlan, firmar, opcionesCookie, valorPlan, wompi } from "@/lib/pagos";

// Prepara un pago: calcula el valor en el servidor, crea la referencia y la firma de Wompi.
// Guarda el pago pendiente en una cookie cerrada con candado para confirmarlo después.
export const POST = async (request: Request) => {
  const sinCache = { "Cache-Control": "no-store" };
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "Inicia sesión para pagar." }, { status: 401, headers: sinCache });
  const w = wompi();
  if (!w) return Response.json({ error: "El cobro con Wompi no está activo." }, { status: 503, headers: sinCache });

  let cuerpo: { plan?: unknown; ciclo?: unknown; correo?: unknown; nombre?: unknown; negocio?: unknown } = {};
  try {
    cuerpo = await request.json();
  } catch {
    cuerpo = {};
  }
  const { plan, ciclo } = cuerpo;
  if (!esPlan(plan) || !esCiclo(ciclo)) {
    return Response.json({ error: "Plan no válido." }, { status: 400, headers: sinCache });
  }

  const centavos = valorPlan(plan, ciclo) * 100;
  const referencia = `VND-${plan}-${ciclo}-${Date.now().toString(36)}-${randomBytes(4).toString("hex")}`;
  // Correo para la confirmación: el que escribió al pagar; si no es válido, el de su cuenta.
  const correo = correoValido(cuerpo.correo) ? cuerpo.correo.trim() : user.email;
  const texto = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 80) : "") || undefined;
  const pendiente = await cerrar(
    { usuario: user.id, referencia, centavos, plan, ciclo, correo, nombre: texto(cuerpo.nombre), negocio: texto(cuerpo.negocio) },
    TTL_PAGO,
  );
  (await cookies()).set(COOKIE_PAGO, pendiente, opcionesCookie(TTL_PAGO));

  const nombre = [user.firstName, user.lastName].filter(Boolean).join(" ");
  return Response.json(
    {
      publicKey: w.pub,
      reference: referencia,
      amountInCents: centavos,
      currency: "COP",
      integrity: firmar(referencia, centavos, w.integridad),
      redirectUrl: new URL("/app", request.url).toString(),
      email: correo,
      nombre: nombre || null,
    },
    { headers: sinCache },
  );
};
