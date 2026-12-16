## Prompt del coding agent · Demo con empresa de ejemplo y recorrido guiado

**P · Persona:** Actúa como diseñador de experiencias de apps para dueños de negocios pequeños. Tu trabajo es que alguien que nunca ha usado Vendora entienda en 3 minutos para qué sirve cada parte y cómo se usa.

**I · Instrucciones:**
1. **Una empresa de ejemplo bien hecha.** Mejora la función `demo()` de `public/vendora.html` para que cuente la historia de un negocio real y creíble:
   - **"Moda Valentina"**, tienda de ropa y calzado en Medellín, dueña "Valentina", meta del mes $12.000.000.
   - Unos 15 productos con tallas, costos y precios realistas. Que haya 2 "por agotarse" y 1 "agotado".
   - Unos 25 clientes repartidos en todos los grupos (VIP, frecuente, nuevo, en riesgo, perdido, ocasional), con lo que les gusta y si autorizaron mensajes.
   - Ventas de los últimos 3 meses en varias formas de pago y canales, gastos del mes, algunos mensajes enviados, 2 envíos y algunos movimientos de inventario.
   - Que el panel de Inicio muestre un mes que va bien pero con cosas por hacer: tareas del día, clientes que se están yendo y algo por agotarse.
2. **Modo demo aparte, sin tocar los datos reales.** Cuando alguien entra al demo:
   - Los datos del demo se cargan en memoria y **no se guardan** ni en el navegador ni en Supabase. Mientras esté en el demo, `save()` y `subirNube()` no hacen nada.
   - Arriba se ve una franja fija: **"Estás viendo el demo de Moda Valentina · Nada de lo que hagas se guarda"** con dos botones: **"Ver el recorrido"** y **"Salir del demo"**.
   - "Salir del demo" vuelve a los datos que la persona tenía antes (o a la pantalla de configurar su negocio si no tenía nada).
   - El demo funciona sin iniciar sesión.
3. **Cómo se entra al demo:**
   - En la bienvenida (`public/inicio.html`), en la portada, junto a "Ver planes y precios", un botón **"Probar el demo"** que lleva a `/app#demo`.
   - En la app, el botón que ya existe "Probar con datos de ejemplo" (en la pantalla de configurar el negocio) ahora abre este modo demo, en vez de reemplazar los datos.
4. **Recorrido guiado paso a paso** (empieza solo al entrar al demo y se puede repetir con "Ver el recorrido"):
   - Una tarjeta flotante que señala cada parte y explica en 2 o 3 frases cortas, sin palabras técnicas: **para qué sirve** y **cómo se usa**, con un ejemplo de Moda Valentina.
   - Pasos, en este orden: Inicio (cómo va el mes, meta, tareas del día) → Registrar venta (los 3 pasos: quién compra, qué lleva, cómo paga) → Clientes (los grupos y para qué sirve cada uno) → Inventario (alertas, sumar o restar, pedir al proveedor) → Cuentas (ganancias, punto de equilibrio) → Mensajes (escribirle a un cliente por WhatsApp) → Vender en línea y Envíos → Conexiones.
   - En cada tarjeta: "Paso 3 de 8", botones **"Anterior"**, **"Siguiente"** y **"Saltar recorrido"**. Al pasar de paso, la app va sola a esa pantalla.
   - El último paso invita a la acción: "¿Te gustó? Configura tu negocio o escoge tu plan", con los dos botones.
5. **Ayuda en cada pantalla, también fuera del demo.** En el título de cada pantalla de la app, un botón pequeño **"¿Cómo se usa?"** que abre la misma explicación de esa pantalla.
6. **Métricas (PostHog), sin datos personales:** manda `demo_abierto` (desde dónde: bienvenida o app), `recorrido_paso` (número y nombre del paso), `recorrido_terminado` y `demo_salir`. Agrega los eventos a la tabla de `docs/metricas.md`.

**D · Destinatario:** Dueños de negocios que venden productos (ropa y calzado, mascotas, cosmética, suplementos, repuestos de motos y ópticas), de cualquier edad, que quieren ver Vendora funcionando antes de pagar.

**L · Límites:**
- No borres ni cambies los datos reales de nadie: el demo nunca escribe en el navegador ni en Supabase.
- No cambies los planes, los precios, el flujo de pago, el inicio de sesión ni las 8 tablas de Supabase.
- No toques las demás secciones de la bienvenida ni las métricas que ya existen.
- Usa la marca de Vendora: verde bosque #12352B, menta #7FD3B0, acento #0E6B52 en botones, naranja #E8833A solo para alertas, Space Grotesk en títulos e Inter en textos. Botones grandes, letra clara, que respete el modo de letra grande.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular y en computador. Mantén "Hecho en NEXT".
- **No publiques en Vercel.** Solo GitHub.

**E · Estructura y cómo sabremos que quedó:**
- En la bienvenida toco "Probar el demo" y entro a Moda Valentina sin iniciar sesión, con la franja de demo arriba.
- El recorrido empieza solo, me lleva por las 8 partes con explicaciones claras y puedo ir adelante, atrás o saltarlo.
- Registro una venta en el demo, recargo la página o salgo del demo, y mis datos reales siguen intactos (y no apareció nada nuevo en Supabase).
- En cualquier pantalla, "¿Cómo se usa?" me explica esa parte.
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build y prueba el demo en local. Haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. **No publiques en Vercel.** Explícame en 2 líneas qué cambió.
