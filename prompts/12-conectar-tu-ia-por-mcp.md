## Prompt del coding agent · Conecta tu propia IA a Vendora (solo mirar)

**P · Persona:** Actúa como desarrollador web experto en Next.js y en MCP. MCP es el "enchufe" estándar que usan las IA (Claude, ChatGPT y otras) para conectarse a otras apps. También cuidas mucho la seguridad de los datos.

**I · Instrucciones:**
1. Antes de escribir código, lee la guía de rutas de esta versión de Next.js en `node_modules/next/dist/docs/` (ver AGENTS.md).
2. **Llaves de conexión en Supabase.** Crea una tabla nueva `llaves_ia` como migración en `supabase/migrations/`. Igual que las otras tablas, tiene RLS encendido y sin políticas. Columnas:
   - `id`
   - `user_id`
   - `nombre`, por ejemplo "Mi Claude"
   - `huella`: la llave guardada con SHA-256, nunca la llave en claro
   - `creada`
   - `ultimo_uso`
   Cada negocio puede tener máximo 5 llaves.
3. **Rutas para manejar las llaves.** Crea `src/app/api/llaves/route.ts`. Solo funciona con la sesión de WorkOS iniciada y cada negocio solo ve y borra las suyas:
   - GET lista las llaves (nombre, creada, último uso).
   - POST crea una llave larga y aleatoria. La muestra **una sola vez** y guarda solo su huella.
   - DELETE la borra.
4. **El servidor MCP.** Créalo en `src/app/api/mcp/[llave]/route.ts` con la librería oficial de MCP (transporte HTTP).
   - Debe aceptar la llave de dos formas:
     - dentro del link (`/api/mcp/<llave>`), para las IA donde solo se pega un link;
     - en el encabezado `Authorization: Bearer <llave>`.
   - Busca la huella, sabe de qué negocio es y lee sus datos con la función `leer_negocio` que ya existe en Supabase. Actualiza `ultimo_uso`.
   - Si la llave no existe o fue borrada, responde que no tiene permiso.
   - Revisa `src/proxy.ts` para que esta ruta no pida la sesión de WorkOS, porque usa su propia llave.
5. **Herramientas de la IA (solo lectura, ninguna cambia nada):**
   - `resumen_del_mes`: ventas, ganancia bruta, ticket promedio, meta y proyección de cierre.
   - `ventas_recientes`: últimos N días, con fecha, productos, total, forma de pago y canal.
   - `inventario`: productos con unidades, mínimo, precio y costo, marcando "por agotarse" y "agotado".
   - `clientes_por_grupo`: VIP, frecuente, nuevo, en riesgo, perdido y ocasional, con nombre, número de compras y última compra.
   - `lo_mas_vendido`: los productos que más se venden en un periodo.
   - `cuentas_del_mes`: ingresos, gastos, pendientes por pagar y si va ganando o perdiendo.

   Pon los cálculos en un archivo aparte, `src/lib/negocio.ts`. Usa exactamente las mismas reglas que la app en `public/vendora.html` (`monthData`, `cliStats`, `pendientes`), para que la IA diga los mismos números que el panel. Cada herramienta lleva una descripción clara en español para que la IA sepa cuándo usarla.
6. **Tarjeta "Conecta tu IA" en la pantalla Conexiones** (`public/vendora.html`):
   - Botón "Crear llave". Al tocarlo, muestra el link de conexión personal (`https://four-ship-vendora.vercel.app/api/mcp/<llave>`) con un botón "Copiar", y avisa: "Guárdalo como una contraseña: quien lo tenga puede ver los datos de tu negocio. Solo se muestra esta vez."
   - Pasos cortos para pegar el link en Claude y en ChatGPT, y una línea para "otras IA compatibles con MCP".
   - Lista de llaves con su nombre, la fecha del último uso y un botón "Borrar".
   - Agrega su texto en la ayuda "¿Cómo se usa?" de Conexiones.
   - Dentro del demo la tarjeta se ve, pero el botón "Crear llave" dice que hay que entrar con tu cuenta.
7. **Métricas:** agrega los eventos `ia_llave_creada` e `ia_llave_borrada`, sin nombres ni llaves. Anótalos en `docs/metricas.md`.
8. **Guía para el equipo y los clientes:** crea `docs/conectar-ia.md`. En palabras simples debe decir:
   - qué es
   - cómo se conecta Claude, ChatGPT u otra IA
   - qué puede ver la IA
   - cómo quitarle el acceso

**D · Destinatario:** Dueños de negocios que venden productos y que ya usan una IA (Claude, ChatGPT u otra). Quieren preguntarle en su idioma "¿cuánto vendí este mes?", "¿qué se me está acabando?" o "¿a qué clientes debería escribirles?". Cualquier negocio que use Vendora puede conectarla si quiere. Es opcional.

**L · Límites:**
- La IA **solo mira**: ninguna herramienta registra ventas ni cambia inventario, clientes o cuentas.
- No mandes a la IA celulares, correos, cédulas ni direcciones de los clientes, ni datos de los empleados. Solo nombre, grupo y compras.
- Nunca guardes la llave en claro. No la mandes a PostHog ni la escribas en los registros.
- Usa solo el stack del proyecto. La librería de MCP es un paquete de npm, no un servicio nuevo. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- No cambies el resto de pantallas, el demo, el login ni cómo se guardan los datos hoy.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.
- **No publiques en Vercel.** Va en el paquete de publicación de mañana. Solo GitHub.

**E · Estructura y cómo sabremos que quedó:**
- En Conexiones aparece "Conecta tu IA". Creo una llave, copio el link, la veo en la lista y la puedo borrar.
- Pruébalo en local con un cliente MCP de prueba:
  - con una llave válida, la IA ve las 6 herramientas;
  - `resumen_del_mes` da los mismos números que el Inicio;
  - con una llave borrada o inventada responde que no tiene permiso;
  - ninguna respuesta trae celulares ni correos.
- Al terminar: trae primero los cambios de mis compañeros (pull), verifica con npm run build y haz commit con un mensaje corto en español y git push. Crea el PR y únelo tú a main. **No publiques en Vercel.** Explícame en 2 líneas qué cambió y cómo conecto mi IA cuando esté publicado.

**Siguientes pasos (otro prompt):** que la IA también pueda hacer cosas, como registrar una venta o ajustar el inventario, pidiendo confirmación antes.
