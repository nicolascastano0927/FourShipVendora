import { signOut } from "@workos-inc/authkit-nextjs";

// Cerrar sesión: borra la sesión y lleva a la landing.
export const GET = async () => {
  await signOut();
};
