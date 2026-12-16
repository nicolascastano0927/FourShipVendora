## Prompt del coding agent · El fondo borroso en todas las pantallas

**P · Persona:** Actúa como diseñador de apps de negocios que cuida que todo se vea moderno y parejo, sin que el fondo distraiga de los números.

**I · Instrucciones:**
1. Toma como modelo las 3 manchas de color borrosas que ya están en la portada de `public/inicio.html`: la clase `.blob` con `.b1` verde menta, `.b2` verde de la marca, `.b3` amarilla suave y la animación `flota`.
2. En `public/inicio.html`, que las manchas no se queden solo en la portada: agrega 2 o 3 manchas más repartidas detrás de las secciones de abajo (Funciones, Cómo funciona, Precios y Preguntas), para que se vean mientras bajo por la página.
3. En `public/vendora.html` pon el mismo fondo borroso:
   - **Pantalla de planes y pago** (`#pay`): bienvenida, precios, "Tus datos", método de pago, procesando y pago aprobado.
   - **Ventana de configuración inicial** (`#setup`).
   - **Área de contenido de la app** (`.main`): Inicio, Ventas, Clientes, Inventario, Cuentas, Gastos y las demás secciones.
   - Allí las manchas van **fijas a la pantalla**, para que se queden quietas en su sitio mientras hago scroll, y **más suaves** que en la portada (menos opacas), para que no distraigan de las tablas y los números.
4. Las manchas siempre van detrás de todo: no tapan textos, tarjetas, tablas ni botones, no se pueden tocar (`pointer-events:none`) y no hacen que la página se corra hacia los lados en celular.
5. El menú lateral verde oscuro y la barra de arriba de la app se quedan con su color de siempre, sin manchas.
6. Agrega las manchas nuevas a las reglas de `prefers-reduced-motion`, para que quien tenga las animaciones apagadas las vea quietas.

**D · Destinatario:** El dueño de un negocio que usa Vendora todos los días para registrar ventas y mirar sus números.

**L · Límites:**
- No cambies textos, botones, tarjetas, tablas, colores de la marca, el menú lateral, la barra de arriba, los planes, los precios, el pago ni el login.
- Los cambios van solo en `public/inicio.html` y `public/vendora.html`. No toques `/landing`, `/plan` ni los componentes de React.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular, en modo claro y oscuro, y con letra grande. Las tarjetas y tablas se tienen que seguir leyendo claro.

**E · Estructura y cómo sabremos que quedó:**
- Abro mi link, bajo por la bienvenida y veo las manchas borrosas también más abajo, no solo arriba.
- Entro a la pantalla de precios y a la app (Inicio, Ventas, Cuentas…): veo el mismo fondo borroso suave detrás de las tarjetas, y todo se sigue leyendo bien.
- En el celular nada se corre hacia los lados.
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build, haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. Explícame en 2 líneas qué cambió.
