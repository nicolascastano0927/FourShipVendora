## Prompt del coding agent · Conexiones: solo lo que de verdad funciona

**P · Persona:** Actúa como diseñador de producto y desarrollador web. Te importa que la app nunca le prometa al dueño algo que todavía no hace.

**I · Instrucciones:**
1. **Pantalla Conexiones** (`public/vendora.html`, lista `CONNS` y función `vConexiones`). Deja solo lo que funciona de verdad:
   - **WhatsApp:** enlaces para escribirles a tus clientes. Queda "Activo".
   - **Google Calendar:** se queda igual (`gcalCard`).
   - **Excel y Google Sheets:** cargar productos y clientes; lleva a Importar.
   - **Conecta tu IA:** se queda igual (`iaCard`).
   - **Instagram:** hoy solo guarda tu usuario, pero dice "Conectado". Cámbiala por "Tu perfil de Instagram". La etiqueta debe decir "Guardado", nunca "Conectado". El botón "Abrir mi Instagram" se queda.
2. **Quita de Conexiones las tarjetas que no conectan de verdad:**
   - MercadoLibre, Shopify, Tiendanube, WooCommerce
   - Transportadoras, Mercado Envíos
   - Wompi, Bold, Mercado Pago, Alegra, Siigo
   - Crédito para inventario

   Quita también el botón "Lo uso" (`data-act="conn"`).
3. **Pon un aviso corto al final de Conexiones:** "Estamos trabajando para conectar Shopify, MercadoLibre, pagos y factura electrónica. Te avisamos cuando estén listas."
4. **Cambia el texto de arriba de Conexiones** (el de WhatsApp). Que diga que WhatsApp, Google Calendar, Excel y tu IA ya funcionan, sin hablar de "marcar las que usas".
5. **No rompas lo que ya está guardado.** Los datos viejos de `D.conn`, por ejemplo `meli` o `bold`, se pueden quedar guardados, pero ninguna pantalla debe mostrarlos como conectados. Busca todos los usos de `D.conn` y revisa que nada falle.
6. **Demo de Moda Valentina:**
   - En `demo()` quita `d.conn={meli:true,bold:true}`.
   - En `AYUDA.conexiones`, el texto "En Moda Valentina" debe decir que Valentina usa WhatsApp para escribirles a sus clientas, ve sus fechas en Google Calendar y le pregunta a su IA cómo va el mes.
   - Revisa que el paso 8 del recorrido siga teniendo sentido.
7. **Bienvenida** (`public/inicio.html`):
   - En la franja "Se conecta con" (lista `IC`) deja solo lo que funciona: WhatsApp, Google Calendar, Excel o Google Sheets y "Tu IA". Agrega una línea pequeña: "Pronto: Shopify, MercadoLibre y pagos".
   - En el plan Crece cambia "Tu perfil de Instagram conectado" por "Tu perfil de Instagram en tu app".
8. **Ficha y ejemplos:**
   - En `FICHA.md`, la línea "Conectar lo que ya usa" debe decir lo que funciona hoy. Mueve el resto a "Qué sigue".
   - En `src/content/ejemplo.ts` cambia Shopify "Conectado" por "Próximamente".

**D · Destinatario:** Dueños de negocios que venden productos, de cualquier edad. Necesitan confiar en que lo que dice Vendora es verdad.

**L · Límites:**
- No conectes servicios nuevos en este paso. Shopify real es el paso 2 y antes hay que mostrárselo a un facilitador.
- Vendora nunca pide contraseñas de otras apps.
- No cambies:
  - la pantalla "Ventas por canal": los canales siguen sirviendo para marcar de dónde vino una venta;
  - los pagos de los planes con Wompi;
  - el login, los datos en Supabase ni las métricas.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.
- **No publiques en Vercel.** Solo GitHub.

**E · Estructura y cómo sabremos que quedó:**
- Conexiones muestra solo WhatsApp, Google Calendar, Excel y Google Sheets, Tu perfil de Instagram y Conecta tu IA, más el aviso de "Pronto".
- No aparece ningún botón "Lo uso" ni la palabra "Conectado" en algo que no conecta.
- El demo y su recorrido siguen funcionando sin errores.
- Al terminar:
  1. Trae primero los cambios de mis compañeros (pull).
  2. Verifica con npm run build y prueba Conexiones en local, en computador y celular.
  3. Haz commit con un mensaje corto en español y git push.
  4. Crea el PR y únelo tú a main. **No publiques en Vercel.**
  5. Explícame en 2 líneas qué cambió.

**Siguientes pasos (otros prompts):**
- Paso 2: la primera conexión real, Shopify. Un botón "Iniciar sesión con Shopify" (el dueño da permiso en la página de Shopify y Vendora nunca ve su contraseña) que trae sus ventas y productos. Necesita una cuenta de desarrollador de Shopify: muéstraselo antes a un facilitador.
- Paso 3: usar los datos de Shopify en el Estudio de mercado y en las sugerencias del Inicio.
- Después, una por una: MercadoLibre, pagos (Wompi o Bold) y la API oficial de WhatsApp. Meta tarda semanas en aprobarla.
