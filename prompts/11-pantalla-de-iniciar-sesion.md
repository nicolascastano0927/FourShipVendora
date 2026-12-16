## Prompt del coding agent · Pantalla de iniciar sesión con la cara de Vendora

**P · Persona:** Actúa como diseñador de apps de negocios y desarrollador web experto en Next.js y en el login con WorkOS (AuthKit). Cuida que se vea serio, confiable y fácil para cualquier edad.

**I · Instrucciones:**
1. Hoy, al tocar "Iniciar sesión", la ruta `src/app/login/route.ts` manda directo a la página genérica de WorkOS. Crea una pantalla propia de Vendora para iniciar sesión, en `public/entrar.html` servida en `/entrar` (como `inicio.html` y `vendora.html`, con su rewrite en `next.config.ts`). Haz que todos los botones "Iniciar sesión" lleven a `/entrar`: los de `public/inicio.html`, la pantalla de planes y el menú de tres rayitas de `public/vendora.html`.
2. Diseño de la pantalla, una sola columna centrada, tomando de referencia solo la estructura limpia del login de Roblox (logo arriba, botones grandes uno debajo del otro, fondo de imagen detrás), pero sin nada infantil:
   - Fondo verde oscuro de la marca con el mismo fondo borroso de manchas de color de `public/inicio.html` (`.blob` con `.b1` menta, `.b2` verde de la marca, `.b3` amarillo suave y la animación `flota`).
   - Arriba, el logo E1 de Vendora (la V de `inicio.html`) con el nombre "Vendora".
   - Una tarjeta con efecto vidrio (fondo semitransparente y desenfoque) que diga "Entra a Vendora" y, debajo, "Maneja las ventas, el inventario y las cuentas de tu negocio".
   - Botón principal grande **"Continuar con Google"**, con el ícono de Google.
   - Botón secundario **"Entrar con mi correo"**.
   - Abajo, un candado con "Tus datos son privados: solo tú ves tu negocio" y un enlace "← Volver al inicio" que lleva a `/`.
   - Usa las mismas letras (Inter y Space Grotesk), colores, botones y animación suave de aparición de la app. Respeta el modo claro y oscuro.
3. Botón "Continuar con Google": que vaya directo a escoger la cuenta de Google, sin pasar por la página genérica de WorkOS. Revisa en la documentación actual de `@workos-inc/authkit-nextjs` cómo pedir el inicio de sesión con el proveedor `GoogleOAuth` (por ejemplo una ruta `/login?con=google`) sin romper lo que ya funciona: el regreso por `/callback` y el permiso de Google Calendar. Si no se puede hacer de forma segura, que los dos botones vayan a la página de WorkOS y explícame por qué.
4. Botón "Entrar con mi correo": que vaya a la página de WorkOS como hoy (`/login`).
5. Que después de iniciar sesión todo siga igual: vuelve a `/app`, y si venía de escoger un plan vuelve al pago con ese plan (lo que ya guarda `sessionStorage` con `vendora.volver` y `vendora.entrarApp`).

**D · Destinatario:** El dueño de un negocio que vende productos, de cualquier edad, que va a entrar a Vendora para pagar su plan o usar la app. Tiene que sentir que es una app seria y segura.

**L · Límites:**
- No cambies el resto de la bienvenida, la app, los planes, los precios, el pago ni el cierre de sesión.
- No cambies la configuración de WorkOS ni las variables de Vercel.
- No pidas ni guardes contraseñas en Vendora: el inicio de sesión lo sigue haciendo WorkOS con Google o con el correo.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular (botones grandes, nada se corre hacia los lados) y respeta `prefers-reduced-motion` para las manchas y animaciones.

**E · Estructura y cómo sabremos que quedó:**
- Toco "Iniciar sesión" en mi link y veo la pantalla de Vendora: logo, fondo borroso, tarjeta "Entra a Vendora" y los dos botones.
- Con "Continuar con Google" llego directo a escoger mi cuenta de Google y vuelvo a la app con mi "Hola, [nombre]".
- Con "Entrar con mi correo" llego a la página de WorkOS y puedo entrar.
- Si escogí un plan y me pidió iniciar sesión, vuelvo al pago con ese mismo plan.
- En el celular se ve completa y ordenada.
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build, haz commit con un mensaje corto en español y git push. Recuérdame que la publicación en Vercel está apagada y hay que darle "Redeploy". Explícame en 2 líneas qué cambió.
