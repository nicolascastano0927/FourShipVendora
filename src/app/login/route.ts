import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Puerta de entrada.
// - /login               → página de WorkOS (entrar con correo u otra opción).
// - /login?con=google    → directo a Google (también da el permiso de Google Calendar).
// - /login?con=apple     → directo a Apple.
// - /login?con=microsoft → directo a Microsoft.
// - /login?con=github    → directo a GitHub.
// El enlace lo arma la librería de WorkOS con sus protecciones (PKCE y "state"), así que el regreso
// por /callback sigue igual. Solo cambiamos el destino de "authkit" (la página de WorkOS) al proveedor.
// Los cuatro proveedores están activados en el panel de WorkOS.
const PROVEEDORES: Record<string, string> = {
  google: "GoogleOAuth",
  apple: "AppleOAuth",
  microsoft: "MicrosoftOAuth",
  github: "GitHubOAuth",
};

export const GET = async (request: Request) => {
  const url = new URL(await getSignInUrl());
  const proveedor = PROVEEDORES[new URL(request.url).searchParams.get("con") || ""];
  if (proveedor) {
    url.searchParams.set("provider", proveedor);
    url.searchParams.delete("screen_hint");
  }
  return redirect(url.toString());
};
