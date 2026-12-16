## Prompt del coding agent · Botón "Iniciar sesión" arriba y sesión obligatoria para pagar

**P · Persona:** Actúa como desarrollador web experto en Next.js y en el login con WorkOS (AuthKit), cuidando que la experiencia sea simple para el dueño de un negocio.

**I · Instrucciones:**
1. **Abrir la app sin login:** hoy `src/proxy.ts` obliga a iniciar sesión para entrar a `/` y `/app`. Cámbialo para que cualquiera pueda abrir Vendora sin iniciar sesión, pero que el proxy siga leyendo la sesión para que `/api/yo` sepa si la persona ya entró. `/api/calendario` y `/logout` siguen funcionando igual.
2. **Botón arriba:** en la barra de arriba de `public/vendora.html`, junto a "Planes y pago" y "Letra grande", agrega un botón **"Iniciar sesión"** con el mismo estilo (clase `easyb`) que lleve a `/login`.
   - Si la persona no ha iniciado sesión, se ve "Iniciar sesión".
   - Si ya inició sesión, el botón se esconde y se ve lo de hoy: "Hola, [nombre]" y "Cerrar sesión".
   - Usa el script que ya consulta `/api/yo` al final del archivo.
3. **Sesión obligatoria para pagar:** en la pantalla de planes y pago (la función `payHTML` y sus botones `data-pay`), cuando la persona escoge un plan y le da al botón para seguir al pago, revisa si ya inició sesión.
   - Si no ha iniciado sesión: muestra un aviso corto, "Para pagar necesitas iniciar sesión", con un botón "Iniciar sesión con Google".
   - Antes de mandarla a `/login`, guarda en `sessionStorage` el plan y el ciclo (mensual o anual) que escogió.
4. **Volver al pago:** cuando vuelva de iniciar sesión, si hay un plan guardado, abre otra vez la pantalla de planes y pago con ese plan y ese ciclo ya escogidos, lista para seguir con el método de pago. Después borra lo guardado.

**D · Destinatario:** El dueño de un negocio que vende productos y quiere probar Vendora. Puede mirar y usar la app libremente, pero para pagar un plan tiene que tener su cuenta.

**L · Límites:**
- Los cambios de diseño van solo en `public/vendora.html` (la versión de mi pareja, la que presentamos). No toques la landing (`/landing`), `/plan` ni los componentes de React.
- No cambies los planes, los precios, los métodos de pago, el modo de prueba ni el resto de pantallas.
- No cambies la configuración de WorkOS ni las variables de Vercel. No agregues servicios nuevos.
- Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular y que el botón respete el modo de letra grande.

**E · Estructura y cómo sabremos que quedó:**
- Abro mi link en una ventana de incógnito: entro directo a Vendora (sin que me pida Google) y arriba veo "Iniciar sesión".
- Voy a "Planes y pago", escojo un plan y le doy a pagar: me pide iniciar sesión.
- Después de entrar con Google, vuelvo al pago con el mismo plan escogido, y arriba dice "Hola, [mi nombre]" y "Cerrar sesión".
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. Explícame en 2 líneas qué cambió.
