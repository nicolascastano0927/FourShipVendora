import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El "portero" de Vendora (WorkOS): ya no obliga a iniciar sesión para entrar.
// Cualquiera puede abrir y usar Vendora; el portero solo lee la sesión para saber
// quién entró (así /api/yo y /api/calendario responden según la persona).
// Iniciar sesión es obligatorio solo para pagar un plan (eso lo revisa vendora.html).
// "/logout" también queda libre: así cerrar sesión siempre vuelve a la página de inicio, aunque la sesión ya haya vencido.
export default authkitProxy({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: ["/", "/app", "/api/yo", "/api/calendario", "/logout"],
  },
});

export const config = { matcher: ["/", "/app", "/api/yo", "/api/calendario", "/logout"] };
