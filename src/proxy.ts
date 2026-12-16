import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El "portero" de Vendora (WorkOS): quien abre la app sin haber iniciado sesión
// va primero a "Entrar con Google" y después vuelve a Vendora.
// La landing (/landing) y el plan (/plan) siguen abiertos para todos.
export default authkitProxy({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: [],
  },
});

export const config = { matcher: ["/", "/app", "/api/yo", "/api/calendario", "/logout"] };
