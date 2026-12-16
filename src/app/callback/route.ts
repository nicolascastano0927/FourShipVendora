import { handleAuth } from "@workos-inc/authkit-nextjs";

// Puerta de regreso: WorkOS devuelve aquí a la persona después de iniciar sesión.
export const GET = handleAuth({ returnPathname: "/" });
