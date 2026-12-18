import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El "portero" de Vendora (WorkOS): ya no obliga a iniciar sesión para entrar.
// Cualquiera puede abrir y usar Vendora; el portero solo lee la sesión para saber
// quién entró (así /api/yo y /api/calendario responden según la persona).
// Iniciar sesión es obligatorio solo para pagar un plan (eso lo revisa vendora.html).
// "/logout" también queda libre: así cerrar sesión siempre vuelve a la página de inicio, aunque la sesión ya haya vencido.
// Las rutas de pago (/api/pago/*, /api/plan), /api/datos y /api/llaves revisan la sesión ellas mismas y responden 401 si falta.
// /api/correo/prueba también revisa la sesión ella misma (manda un correo de prueba solo a quien inició sesión).
// /api/mcp (la IA conectada del dueño) no pasa por el portero: usa su propia llave de conexión.
export default authkitProxy({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: ["/", "/app", "/api/yo", "/api/calendario", "/logout", "/api/pago/config", "/api/pago/iniciar", "/api/pago/confirmar", "/api/plan", "/api/datos", "/api/llaves", "/api/correo/prueba", "/api/correo/compra", "/api/prueba"],
  },
});

export const config = { matcher: ["/", "/app", "/api/yo", "/api/calendario", "/logout", "/api/pago/config", "/api/pago/iniciar", "/api/pago/confirmar", "/api/plan", "/api/datos", "/api/llaves", "/api/correo/prueba", "/api/correo/compra", "/api/prueba"] };
