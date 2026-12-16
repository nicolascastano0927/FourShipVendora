# Conecta tu IA a Vendora

Cualquier negocio que usa Vendora puede conectar su propia IA, sea Claude, ChatGPT u otra, y preguntarle cosas de su negocio en sus palabras:

- "¿Cuánto vendí este mes? ¿Voy a llegar a la meta?"
- "¿Qué se me está acabando?"
- "¿A qué clientes debería escribirles esta semana?"
- "¿Estoy ganando o perdiendo este mes?"

Es opcional. Si no la conectas, Vendora funciona igual.

## Qué es (en simple)

**MCP** es como un enchufe estándar. Las IA lo usan para conectarse a otras apps. Vendora tiene ese enchufe, y para usarlo tu IA necesita una **llave de conexión**.

La llave funciona como la llave de un locker: abre **solo** los datos de tu negocio, y la puedes botar cuando quieras.

## Cómo conectarla

1. En Vendora entra con tu cuenta y ve a **Conexiones → Conecta tu IA**.
2. Ponle un nombre a la llave para reconocerla, por ejemplo "Mi Claude", y toca **Crear llave**.
3. Copia tu **link de conexión**. Se muestra **una sola vez**: guárdalo como una contraseña.
4. Pégalo en tu IA:
   - **Claude:** Configuración → Conectores → "Agregar conector personalizado". Ponle un nombre, pega el link y guarda.
   - **ChatGPT:** Configuración → Aplicaciones y conectores. Activa el modo desarrollador y crea un conector. Pega el link y escoge "Sin autenticación".
   - **Otras IA compatibles con MCP:** busca "Agregar servidor MCP" o "conector" y pega el link.
     - Si tu IA pide la llave por aparte, usa como dirección `https://four-ship-vendora.vercel.app/api/mcp`.
     - La llave es lo que va después de `/api/mcp/` en tu link. Va en el encabezado `Authorization: Bearer <llave>`.
     - Si tu IA lo permite, esta forma es un poco más segura que pegar el link completo.
5. Listo. Pregúntale a tu IA cómo va tu negocio.

Los nombres de los menús de Claude y ChatGPT cambian de vez en cuando. Si no encuentras la opción, busca "conectores" en la configuración de tu IA.

## Qué puede ver la IA

La IA **solo mira**. No puede registrar ventas ni cambiar el inventario, los clientes o las cuentas. Tiene 6 herramientas:

| Herramienta | Qué responde |
|---|---|
| `resumen_del_mes` | Ventas, número de ventas, ganancia bruta, ticket promedio, meta y proyección de cierre |
| `ventas_recientes` | Ventas de los últimos días: fecha, cliente (solo el nombre), productos, total, forma de pago y canal |
| `inventario` | Productos con unidades, mínimo, precio, costo y si están por agotarse o agotados |
| `clientes_por_grupo` | Clientes VIP, frecuentes, nuevos, en riesgo, perdidos y ocasionales, con su nombre, compras y última compra |
| `lo_mas_vendido` | Lo que más plata ha vendido en un periodo, con su margen |
| `cuentas_del_mes` | Ingresos, gastos, ganancia, lo que falta por pagar y si va ganando o perdiendo |

Los números son los mismos que ves en el panel de Vendora. Se calculan con las mismas reglas y con la hora de Colombia.

**Lo que la IA nunca recibe:**
- celulares, correos, cédulas ni direcciones de tus clientes;
- datos de tus empleados;
- los contactos de tus proveedores.

## Cómo quitarle el acceso

En **Conexiones → Conecta tu IA**, toca **Borrar** en la llave. Deja de funcionar al instante y esa IA ya no puede ver tu negocio.

Puedes tener hasta 5 llaves, por ejemplo una para Claude y otra para ChatGPT. En la lista ves cuándo se usó cada una por última vez.

## Cómo está hecho (para el equipo)

- **Llaves:** tabla `llaves_ia` en Supabase (`supabase/migrations/20261216_llaves_ia.sql`).
  - Solo guarda la **huella** de la llave (SHA-256), nunca la llave en claro.
  - Tiene RLS encendido y sin políticas: solo el servidor la usa.
  - Máximo 5 llaves por negocio.
- **Crear, listar y borrar llaves:** `src/app/api/llaves/route.ts`. Necesita sesión de WorkOS y cada negocio solo ve las suyas.
- **El enchufe MCP:**
  - `src/app/api/mcp/[llave]/route.ts`, con la llave en el link;
  - `src/app/api/mcp/route.ts`, con la llave en el encabezado;
  - los dos usan `src/lib/mcp.ts`, con la librería oficial `@modelcontextprotocol/sdk`.
  - No pasa por el portero de WorkOS porque usa su propia llave.
- **Cálculos:** `src/lib/negocio.ts`. Copian las reglas de `public/vendora.html` (`monthData`, `cliStats`, `pendientes`). **Si cambias una regla en la app, cámbiala también aquí.**
- **Tarjeta en la app:** función `iaCard()` en `public/vendora.html`.
- **Métricas:** `ia_llave_creada` e `ia_llave_borrada`, sin la llave ni su nombre. Ver `docs/metricas.md`.
- Ojo: con la llave dentro del link, la dirección completa puede quedar en los registros de visitas de Vercel. Por eso la llave se puede borrar y cambiar cuando quieras.
