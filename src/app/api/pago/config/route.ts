import { wompi } from "@/lib/pagos";

// Le dice a la app si el cobro con Wompi está activo (sin mostrar ninguna clave secreta).
export const GET = async () => {
  const w = wompi();
  return Response.json(
    { activo: !!w, real: !!w?.real },
    { headers: { "Cache-Control": "no-store" } },
  );
};
