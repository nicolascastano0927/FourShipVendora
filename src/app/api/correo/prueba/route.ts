import { withAuth } from "@workos-inc/authkit-nextjs";
import { correoPrueba, estadoClaves } from "@/lib/correo";

// Revisa los correos: manda una prueba SOLO al correo de la cuenta que inició sesión
// y dice qué pasó, sin mostrar las claves. Ábrelo en el navegador: /api/correo/prueba
export const GET = async () => {
  const sinCache = { "Cache-Control": "no-store" };
  const { user } = await withAuth();
  if (!user) return Response.json({ error: "Inicia sesión primero en /entrar." }, { status: 401, headers: sinCache });
  const claves = estadoClaves();
  const r = await correoPrueba(user.email, user.firstName);
  const ayuda: Record<string, string> = {
    "faltan-claves": "Vercel no ve GMAIL_USER o GMAIL_APP_PASSWORD en este proyecto. Revisa que estén en el proyecto (no en el equipo) y haz Redeploy.",
    EAUTH: "Gmail no aceptó el correo o la contraseña de aplicación. Crea una nueva en myaccount.google.com/apppasswords y cámbiala en Vercel.",
  };
  return Response.json(
    { claves, ...r, ayuda: r.enviado ? "Listo: revisa tu bandeja (y Spam)." : ayuda[r.error || ""] || "No se pudo enviar." },
    { headers: sinCache },
  );
};
