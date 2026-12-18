# Correos de Vendora (Gmail)

Vendora manda correos automáticos desde la cuenta de Gmail del equipo: **fourship.vendora@gmail.com**. El código está en `src/lib/correo.ts`.

| Cuándo | Correo | A quién |
|---|---|---|
| La persona crea su cuenta (primer inicio de sesión, menos de 10 minutos) | "¡Bienvenido al equipo Vendora!" | Correo de su cuenta |
| Cada vez que inicia sesión después | "Nuevo inicio de sesión en Vendora" (fecha y hora de Colombia) | Correo de su cuenta |
| Wompi aprueba un pago | "Confirmación de compra": plan, ciclo, valor, medio de pago, fecha, vigencia y referencia | El correo que escribió en el formulario de pago (si no es válido, el de su cuenta) |
| Paga en modo de prueba (Wompi apagado, el pago se simula) | "Confirmación de compra" con el aviso de modo de prueba (sale de `/api/correo/compra`) | Correo de su cuenta |

Los correos salen **después** de responder, así entrar o pagar no se demora. Si Gmail falla, la app sigue funcionando normal.

## Activarlo (una sola vez)

1. Entra a la cuenta de Gmail que va a enviar los correos y activa la **verificación en 2 pasos** (myaccount.google.com → Seguridad).
2. Ve a myaccount.google.com/apppasswords, crea una contraseña de aplicación llamada "Vendora" y copia las 16 letras.
3. En Vercel → proyecto → Settings → Environment Variables, agrega:
   - `GMAIL_USER` = fourship.vendora@gmail.com (si no la pones, el código usa ese mismo correo).
   - `GMAIL_APP_PASSWORD` = las 16 letras (sin espacios).
4. Vuelve a publicar (Deployments → Redeploy) para que tome las variables.
5. Inicia sesión en la app y abre `/api/correo/prueba`: te dice si el correo salió o qué falta.

Esas claves nunca van en el código ni en GitHub. Para probar en tu computador, ponlas en `.env.local`.

## Privacidad

- No se guarda ningún correo extra: se usa el de la cuenta o el que la persona escribe al pagar, solo para mandar el recibo.
- Los correos nunca se mandan a PostHog. Si un envío falla, el registro solo dice el tipo de error, sin el correo de la persona.
- Gmail gratis permite unos 500 correos al día: alcanza de sobra para el Demo Day.
