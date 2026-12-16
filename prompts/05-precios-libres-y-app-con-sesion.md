## Prompt del coding agent · Pantalla de precios libre y la app completa solo con sesión

**P · Persona:** Actúa como desarrollador web experto en Next.js y en el login con WorkOS (AuthKit), cuidando que el recorrido sea simple y claro para el dueño de un negocio.

**I · Instrucciones:**
1. **La primera pantalla se ve sin iniciar sesión:** en `public/vendora.html`, quien abre Vendora sin haber iniciado sesión ve la pantalla principal de bienvenida y precios, la que arma `payHTML` cuando `PU.step` es 'planes': "Todo tu negocio en un solo lugar" y los 3 planes.
   - Puede mirar los planes y cambiar entre Mensual y Anual sin iniciar sesión.
   - Esto pasa aunque en ese navegador alguna vez se haya usado el botón del logo para saltar a la app (`vendora.skip`).
2. **Botón "Iniciar sesión" en esa pantalla:** arriba a la derecha de la pantalla de precios, en la barra donde están el logo y el nombre Vendora, pon un botón **"Iniciar sesión"** que lleve a `/login`.
   - El botón pequeño del logo que hoy salta a la app (`data-pay="skip"`) también debe llevar a iniciar sesión si la persona no ha entrado.
3. **Al iniciar sesión, pasa a la app completa:** cuando la persona vuelve de iniciar sesión con el botón "Iniciar sesión", cierra la pantalla de precios y muéstrale la app completa: el menú lateral, Inicio, Ventas, etc.
   - Usa `sessionStorage` para recordar que pidió entrar a la app. Así se distingue de cuando inició sesión para pagar.
4. **La app completa solo con sesión:** si alguien sin sesión trata de ir a una sección de la app (por ejemplo `#inicio` o `#venta`), se queda en la pantalla de precios. Quien ya inició sesión entra directo a la app al abrir el link, igual que hoy.
5. **El pago sigue igual:** escoger un plan y pagar sigue pidiendo iniciar sesión, como quedó en el prompt 04. Después de iniciar sesión por el pago, vuelve al pago con el mismo plan y ciclo, no a la app.
6. **Barra de arriba de la app:** el "Hola, [nombre]" y el "Cerrar sesión" siguen igual. El botón "Iniciar sesión" de esa barra ya no hace falta, porque sin sesión no se llega a la app: quítalo o déjalo escondido. Al cerrar sesión, la persona vuelve a quedar en la pantalla de precios.

**D · Destinatario:** El dueño de un negocio que vende productos. Primero mira qué es Vendora y cuánto cuesta sin compromiso; cuando decide entrar o pagar, inicia sesión con Google.

**L · Límites:**
- Los cambios van solo en `public/vendora.html` (la versión de mi pareja, la que presentamos) y, si hace falta, en `src/proxy.ts`. No toques la landing (`/landing`), `/plan` ni los componentes de React.
- Mantén el resto igual: no cambies el diseño de la pantalla de precios, los planes, los precios, los métodos de pago, el modo de prueba ni las pantallas de la app.
- No cambies la configuración de WorkOS ni las variables de Vercel. No agregues servicios nuevos.
- Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular y que respete el modo de letra grande.

**E · Estructura y cómo sabremos que quedó:**
- En una ventana de incógnito abro mi link: veo la pantalla de bienvenida y precios sin que me pida Google, y arriba un botón "Iniciar sesión".
- Si escribo `#inicio` al final del link sin haber iniciado sesión, sigo en la pantalla de precios.
- Le doy a "Iniciar sesión", entro con Google y paso a la app completa con mi "Hola, [nombre]" arriba.
- Si en vez de eso escojo un plan y le doy a pagar, me pide iniciar sesión y vuelvo al pago con ese plan.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. Explícame en 2 líneas qué cambió.
