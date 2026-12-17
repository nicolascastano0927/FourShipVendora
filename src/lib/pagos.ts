import { createHash } from "crypto";
import { sealData, unsealData } from "iron-session";

// Pagos con Wompi (pasarela colombiana: tarjeta, PSE, Nequi y más).
// Los precios viven aquí en el servidor: el navegador no puede cambiarlos.
// Para activar el cobro real, en Vercel van WOMPI_PUBLIC_KEY y WOMPI_INTEGRITY_SECRET
// (pub_test_… para pruebas, pub_prod_… para cobrar de verdad). Nunca en el código.

export const PRECIOS = { negocio: 99900 } as const; // un solo plan con todas las funciones
export type PlanId = keyof typeof PRECIOS;
export type Ciclo = "mes" | "anual";
export const esPlan = (p: unknown): p is PlanId => typeof p === "string" && p in PRECIOS;
export const esCiclo = (c: unknown): c is Ciclo => c === "mes" || c === "anual";
export const valorPlan = (p: PlanId, c: Ciclo) => (c === "anual" ? PRECIOS[p] * 10 : PRECIOS[p]);

export function wompi() {
  const pub = process.env.WOMPI_PUBLIC_KEY;
  const integridad = process.env.WOMPI_INTEGRITY_SECRET;
  if (!pub || !integridad) return null;
  const real = pub.startsWith("pub_prod_");
  return {
    pub,
    integridad,
    real,
    api: real ? "https://production.wompi.co/v1" : "https://sandbox.wompi.co/v1",
  };
}

// Firma de integridad que pide Wompi: SHA-256 de referencia + valor en centavos + moneda + secreto.
export const firmar = (referencia: string, centavos: number, secreto: string) =>
  createHash("sha256").update(`${referencia}${centavos}COP${secreto}`).digest("hex");

export const COOKIE_PAGO = "vd-pago"; // pago que se está haciendo (dura un día)
export const COOKIE_PLAN = "vd-plan"; // plan pagado y confirmado con Wompi
const UN_DIA = 60 * 60 * 24;
const UN_ANO = UN_DIA * 400;

export type PagoPendiente = {
  usuario: string;
  referencia: string;
  centavos: number;
  plan: PlanId;
  ciclo: Ciclo;
  correo?: string; // a dónde mandar la confirmación de compra (lo escribe la persona al pagar)
  nombre?: string;
  negocio?: string;
};
export type PlanPagado = {
  usuario: string;
  plan: PlanId;
  ciclo: Ciclo;
  valor: number;
  fecha: string;
  vence: number;
  ref: string;
  metodo: string;
  modo?: "prueba" | "real"; // prueba = llaves pub_test_ de Wompi (no se cobra plata de verdad)
};

function clave() {
  const c = process.env.WORKOS_COOKIE_PASSWORD;
  if (!c || c.length < 32) throw new Error("Falta WORKOS_COOKIE_PASSWORD");
  return c;
}

export const cerrar = (d: PagoPendiente | PlanPagado, ttl: number) => sealData(d, { password: clave(), ttl });
export async function abrir<T>(sellado: string | undefined, ttl: number): Promise<T | null> {
  if (!sellado) return null;
  try {
    return (await unsealData<T>(sellado, { password: clave(), ttl })) || null;
  } catch {
    return null;
  }
}
export const TTL_PAGO = UN_DIA;
export const TTL_PLAN = UN_ANO;

export const opcionesCookie = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge,
});
