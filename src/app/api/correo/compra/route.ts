import { withAuth } from "@workos-inc/authkit-nextjs";
import { esCiclo, esPlan, valorPlan, wompi } from "@/lib/pagos";
import { conTiempo, correoCompra } from "@/lib/correo";

// Recibo por correo de un pago en MODO DE PRUEBA: cuando el cobro con Wompi está apagado,
// el pago se simula en el navegador y la app avisa aquí para que llegue el correo de compra.
// Con Wompi activo no se manda nada desde aquí: el recibo lo manda /api/pago/confirmar
// cuando Wompi aprueba el pago de verdad.
// El correo solo va a la cuenta que inició sesión (nunca a un correo que escriban en la página).
const sinCache = { "Cache-Control": "no-store" };
const METODOS: Record<string, string> = { tarjeta: "tarjeta", pse: "PSE", nequi: "Nequi", breb: "Bre-B" };

export const POST = async (req: Request) => {
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "Sin sesión" }, { status: 401, headers: sinCache });
  if (wompi()) return Response.json({ enviado: false, error: "cobro-real" }, { status: 409, headers: sinCache });

  let b: Record<string, unknown> = {};
  try {
    b = await req.json();
  } catch {}
  const plan = b.plan, ciclo = b.ciclo;
  if (!esPlan(plan) || !esCiclo(ciclo)) return Response.json({ error: "Plan no válido" }, { status: 400, headers: sinCache });

  const texto = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
  const ahora = new Date();
  const vence = new Date(ahora);
  if (ciclo === "anual") vence.setFullYear(vence.getFullYear() + 1);
  else vence.setMonth(vence.getMonth() + 1);

  const r = await conTiempo(
    correoCompra(user.email, {
      nombre: texto(b.nombre, 60) || user.firstName || null,
      negocio: texto(b.negocio, 80) || null,
      plan,
      ciclo,
      valor: valorPlan(plan, ciclo),
      fecha: ahora.toISOString(),
      vence: vence.getTime(),
      ref: texto(b.ref, 24).replace(/[^A-Za-z0-9-]/g, "") || "VND-PRUEBA",
      metodo: METODOS[texto(b.metodo, 10)] || "otro",
      modo: "prueba",
    }),
  );
  return Response.json(r, { headers: sinCache });
};
