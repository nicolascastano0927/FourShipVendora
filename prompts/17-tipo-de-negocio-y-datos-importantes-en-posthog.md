## Prompt del coding agent · Tipo de negocio y datos importantes en PostHog

**P · Persona:** Actúa como analista de producto y desarrollador web, cuidadoso con la privacidad de los usuarios.

**I · Instrucciones:**
1. **Datos generales de cada negocio en PostHog (nada personal):** En `public/vendora.html`, cuando la persona inicia sesión y ya se cargaron sus datos (cerca de donde se llama `vmetQuien`), manda a PostHog solo estas características del negocio:
   - `tipo_negocio` (ropa, mascotas, comida…, sale de `D.cfg.tipo`; si no lo ha escogido, "sin_escoger")
   - `plan` (el plan que tiene, o "sin_plan")
   - `configuracion_lista` (sí o no)
   Guárdalas como características de la persona en PostHog y también para que viajen con todos sus eventos, así se puede separar cualquier gráfica por tipo de negocio. Agrega a `public/metricas.js` (la ruta `src/app/metricas.js/route.ts`) una función pequeña para esto, por ejemplo `vmetNegocio({...})`. Actualízalas cuando cambien: al terminar la configuración inicial, al cambiar el tipo en Configuración y al pagar el plan. En el demo de Moda Valentina no se manda nada de esto.
2. **4 gráficas nuevas en el panel "Vendora: cómo usan la app"** (proyecto 818307, panel 2516016), hechas con PostHog:
   - **Ventas por tipo de negocio:** Cantidad de `venta_registrada` y suma de `total`, separadas por tipo de negocio.
   - **Plata vendida con Vendora cada semana:** Suma de `total` de `venta_registrada` por semana.
   - **Camino de una cuenta nueva:** Embudo de iniciar sesión → `configuracion_terminada` → primera `venta_registrada` → `pago_exitoso`.
   - **Negocios activos por tipo:** Personas únicas que registran ventas cada semana, separadas por tipo de negocio.
3. Actualiza `docs/metricas.md`: las 4 gráficas nuevas en la tabla del panel, las características que se mandan y para qué sirven.

**D · Destinatario:** El equipo de Vendora (y el jurado del pitch), para entender qué tipos de negocio usan más Vendora y si les sirve.

**L · Límites:**
- Nunca mandes a PostHog correos, nombres, celulares, nombre del negocio, ciudad, nombres de clientes ni de productos. Solo los tres datos generales de arriba.
- No cambies los eventos que ya existen ni las gráficas que ya están en el panel.
- No cambies cómo se ve la app.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En PostHog, al abrir una persona se ve su tipo de negocio, su plan y si terminó la configuración, pero no su correo ni su nombre.
- El panel "Vendora: cómo usan la app" tiene las 4 gráficas nuevas, y las de tipo de negocio se pueden ver separadas por ropa, mascotas, etc.
- En el demo no se manda nada de esto.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió y dame el link del panel.
