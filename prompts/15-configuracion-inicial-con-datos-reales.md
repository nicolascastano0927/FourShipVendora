## Prompt del coding agent · Configuración inicial con datos reales

**P · Persona:** Actúa como diseñador de apps para dueños de negocios pequeños en Colombia (de cualquier edad, algunos con poca experiencia en tecnología) y desarrollador web cuidadoso con los datos.

**I · Instrucciones:**
1. En `public/vendora.html`, reemplaza la ventanita "Configura tu negocio" (`#setup` / `#setupForm`) por una **configuración inicial paso a paso**: una pantalla por paso, con una barra que diga "Paso 2 de 7", y botones "Atrás" y "Siguiente". Sale cuando una cuenta nueva entra por primera vez (cuando `D.cfg.negocio` está vacío). Lo que va llenando se guarda al pasar de paso, para que no se pierda si cierra la ventana.
2. Los 7 pasos (con * los obligatorios):
   - **1 · Tu negocio:** nombre del negocio*, tipo de negocio* (la lista de `TIPOS`, **sin ninguno marcado**), ciudad* y tu nombre*.
   - **2 · Contacto:** WhatsApp del negocio (10 números) y correo del negocio, con la misma revisión de formato que ya usa la app. Usuario de Instagram (opcional).
   - **3 · Cómo vendes:** por dónde vendes (puede escoger varios de `CANALES`), qué formas de pago recibes (efectivo, tarjeta o datáfono, Nequi o Daviplata, Bre-B, link de pago) y si haces envíos (sí o no).
   - **4 · Tu meta:** meta de ventas al mes en pesos*, con la explicación "Es lo que quieres vender en un mes; puedes cambiarla después".
   - **5 · Tus gastos fijos:** lista **vacía** donde agrega cada gasto fijo real: nombre, categoría (de `CATS0`) y valor al mes. Botón "No tengo gastos fijos".
   - **6 · Tu equipo:** "¿Tienes empleados?" Si dice sí, agrega cada uno con nombre*, cargo y salario mensual* (cédula y celular opcionales), y pregunta si pagas prestaciones y seguridad social (`D.cfg.prest`). Si dice no, sigue.
   - **7 · Tus productos y clientes:** tres caminos. "Importar mi Excel" lleva a `#importar`. "Agregar a mano" usa los mismos formularios que ya existen en Inventario y Clientes: producto con nombre, categoría, talla o variante, unidades, mínimo para avisar, precio, costo y proveedor; cliente con su autorización de datos (Ley 1581). "Lo hago después" también sirve.
   - **Al final:** un resumen de lo que llenó y el botón "Empezar a usar Vendora".
3. **Nada inventado:**
   - Quita los valores que vienen puestos en `blank()`: tipo `'ropa'` y los gastos "Arriendo del local" y "Servicios e internet" en cero. Una cuenta nueva empieza con todo vacío.
   - Quita el botón "Probar con datos de ejemplo" de la configuración inicial y "Cargar datos de ejemplo" de Configuración. El demo de Moda Valentina se queda igual, aparte, sin tocar los datos reales.
   - Los textos grises dentro de los campos solo explican el formato ("10 números", "en pesos al mes"), nunca un nombre, ciudad o valor de mentira.
   - Si alguien no llena un campo opcional, queda vacío. Nunca se llena con algo por defecto.
   - **Todo lo llena el usuario:** cada campo empieza vacío y lo escribe o escoge él mismo. No lo llenes solo con lo que escribió al pagar (quita el autollenado de `prefillSetup`).
4. **Que la app use estas respuestas:**
   - En "Registrar venta", los canales y las formas de pago que escogió salen de primeros.
   - Si no hace envíos, "Envíos" aparece como opcional en el menú.
   - Guarda los datos nuevos (`canales`, `pagos`, `envios`) en `D.cfg`. Revisa que `normalize()` no los borre y que se guarden en Supabase junto con lo demás del negocio.
   - En Configuración se pueden cambiar todas estas respuestas después.
5. **Cuentas que ya existen:** no les vuelvas a mostrar los 7 pasos. Si les faltan datos nuevos (canales, formas de pago, envíos), muestra una barrita "Completa los datos de tu negocio" que abre solo los pasos que faltan.
6. Actualiza la ayuda "¿Cómo se usa?" de Configuración y el texto "Tus datos se guardan en este navegador", porque ya se guardan en la nube con su cuenta.

**D · Destinatario:** Dueños de negocios pequeños en Colombia que acaban de pagar su plan y van a usar Vendora con los datos reales de su negocio.

**L · Límites:**
- Mantén el formato de la app: los mismos colores, tarjetas, botones (`.btn`, `.btn2`), campos (`.in`, `.fgrid`) y letra que ya usa Vendora. También los mismos formatos de datos: pesos con puntos ($1.200.000), celular de 10 números y correo válido.
- No cambies el demo de Moda Valentina, los planes, el pago ni el inicio de sesión.
- No borres ni cambies los datos de las cuentas que ya existen.
- No inventes datos ni pongas ejemplos que puedan confundirse con información real.
- Los datos de clientes solo se guardan con su autorización (Ley 1581).
- No mandes nombres, correos ni celulares a PostHog. Puedes medir `configuracion_paso` (solo el número del paso) y `configuracion_terminada`.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- No publiques en Vercel sin mi permiso: deja todo en GitHub (main) para el próximo paquete.
- Botones grandes, letra clara, que funcione con "letra grande" y que se vea bien en celular. Mantén el pie de página "Hecho en NEXT".

**E · Estructura y cómo sabremos que quedó:**
- Con una cuenta nueva: aparecen los 7 pasos, nada viene lleno ni marcado, y no deja seguir sin los campos con *.
- Al terminar, Inicio muestra mi negocio con mi nombre y mi meta, Gastos muestra solo los gastos fijos que yo puse, y Registrar venta muestra primero mis canales y formas de pago.
- Si cierro y vuelvo a entrar desde otro navegador con mi cuenta, todo sigue ahí.
- El demo sigue funcionando igual y no mezcla sus datos con los míos.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push (y únelo a main). Explícame en 2 líneas qué cambió.
