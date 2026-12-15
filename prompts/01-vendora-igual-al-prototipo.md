## Prompt del coding agent · Vendora igual al prototipo (ficha + página de venta + app + plan)

**P · Persona:** Actúa como un diseñador y desarrollador web experto en software de gestión para negocios, que sabe pasar un prototipo a una página real sin perder ningún detalle.

**I · Instrucciones:**
1. Lee el prototipo de Vendora (https://claude.ai/artifact/ApuwghqpUxqJJ1zodZ1zRx) y úsalo como guía exacta: mismos textos, secciones, colores, letras, gráficas, botones y orden.
2. Actualiza `FICHA.md` para que Vendora no sea solo WhatsApp sino la plataforma completa:
   - La acción principal pasa a ser: "Ver en un solo panel cómo va el negocio y actuar en un toque: recuperar clientes por WhatsApp, registrar ventas, vender en línea con un solo inventario y crear guías de envío".
   - Las pantallas del boceto pasan a ser las 8 de la app: Inicio, Registrar venta, Clientes, Cuentas, Mensajes WhatsApp, Ventas en línea, Envíos y Conexiones.
   - Ajusta "Cómo usa cada herramienta" y "Qué sigue" para que cuadren con esto (lo que se conecta de verdad con MercadoLibre, Shopify, transportadoras, pagos y factura sigue en "Qué sigue"; en el MVP se ve con datos de ejemplo).
3. Haz la página de inicio (`/`) igual a la vista "Página de venta" del prototipo, con el contenido en `src/content/producto.ts`.
4. Haz la app en `/app` con el menú lateral y sus 8 pantallas, igual a la vista "La app" del prototipo, incluido el botón "Letra grande".
5. Haz la página `/plan` igual a la vista "Plan de negocio" del prototipo.
6. Pon arriba la barra verde con el logo de Vendora y las 3 pestañas (La app, Página de venta, Plan de negocio) para moverse entre las tres.
7. Todos los datos de ejemplo (clientes, ventas, productos, mensajes, envíos, conexiones, gráficas) van en `src/content/ejemplo.ts`, con la misma forma de la información que dice la ficha, para cambiarlos fácil por datos reales en la Capa 3.

**D · Destinatario:** Dueños de negocios de todo tipo y tamaño con clientes que repiten (ropa, mascotas, cosmética, suplementos, repuestos, ópticas, restaurantes, peluquerías…), empezando por Medellín y Bogotá. Personas de 20 a 70 años: todo debe ser fácil de leer y tocar.

**L · Límites:**
- No conectes servicios nuevos todavía (nada de Supabase, WorkOS, PostHog ni ElevenLabs): todo funciona con datos de ejemplo y se marca "Datos de ejemplo de una tienda ficticia".
- No inventes datos de clientes reales ni pongas nombres de personas reales.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (el menú lateral pasa arriba en pantallas pequeñas, como en el prototipo).

**E · Estructura y cómo sabremos que quedó:**
- En mi link de Vercel, `/` se ve igual a la página de venta del prototipo; `/app` muestra las 8 pantallas y se puede navegar entre ellas; `/plan` muestra el plan de negocio.
- Los botones del prototipo funcionan igual: registrar venta, escoger cliente y ver el mensaje, cambiar tipo de negocio, escoger transportadora y crear guía, conectar y desconectar, mensual o anual en precios y letra grande.
- `FICHA.md` describe Vendora como plataforma completa, no solo WhatsApp.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos:** después de esto, `/capa-2-cuentas` para que la dueña entre con Google a `/app`.
