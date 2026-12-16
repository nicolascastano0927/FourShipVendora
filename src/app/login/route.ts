import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Puerta de entrada: lleva a la pantalla de WorkOS para entrar con Google o correo.
export const GET = async () => {
  const signInUrl = await getSignInUrl();
  return redirect(signInUrl);
};
