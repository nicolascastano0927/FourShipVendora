import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Puerta de entrada.
// - /login            → página de WorkOS (entrar con correo o con Google).
// - /login?con=google → directo a escoger la cuenta de Google, sin la página genérica de WorkOS.
// En los dos casos el enlace lo arma la librería de WorkOS con sus protecciones (PKCE y "state"),
// así que el regreso por /callback y el permiso de Google Calendar siguen igual.
// Solo cambiamos el destino de "authkit" (la página de WorkOS) a "GoogleOAuth".
export const GET = async (request: Request) => {
  const url = new URL(await getSignInUrl());
  if (new URL(request.url).searchParams.get("con") === "google") {
    url.searchParams.set("provider", "GoogleOAuth");
    url.searchParams.delete("screen_hint");
  }
  return redirect(url.toString());
};
