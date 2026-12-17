## Prompt del coding agent · Guardar el plan pagado en Supabase y cobro en modo prueba

**P · Persona:** Actúa como desarrollador web experto en pagos seguros en Colombia (Wompi) y en Supabase, que explica todo sin tecnicismos.

**I · Instrucciones:**
1. **Tabla nueva en Supabase** (proyecto `iedymdpruzqrioqbwjeg`), con su archivo en `supabase/migrations/`: `planes_pagados`, con quién pagó (`user_id` de WorkOS), plan (emprende, negocio o crece), ciclo (mes o anual), valor, fecha de pago, fecha en que vence, referencia de Wompi (única, para que el mismo pago no se guarde dos veces), método de pago y modo (`prueba` o `real`). Con RLS activado y sin acceso para `anon` ni `authenticated`: solo el servidor la lee y la escribe, igual que `llaves_ia`. Antes de crearla, muéstrame las columnas y para qué sirve cada una.
2. **Guardar el pago al confirmarlo:** en `src/app/api/pago/confirmar/route.ts`, cuando Wompi diga que el pago está APROBADO y el valor coincide, guarda el plan en `planes_pagados` (usando `src/lib/supabase.ts`). Si esa referencia ya estaba guardada, no la dupliques. El modo es `real` si la llave empieza por `pub_prod_` y `prueba` si empieza por `pub_test_`.
3. **Leer el plan desde Supabase:** en `src/app/api/plan/route.ts`, el plan vigente sale de `planes_pagados` (el último que no ha vencido de esa persona), no de la cookie del navegador. Así, si el cliente cambia de celular o borra el historial, sigue entrando. La cookie `vd-plan` puede quedar solo como respaldo rápido o eliminarse. Tú decides lo más simple y seguro, y me lo explicas en una línea.
4. **Que se note el modo prueba:** `/api/pago/config` ya dice si el cobro es real o de prueba. En `public/vendora.html`, cuando Wompi esté en modo prueba, muestra en la pantalla de pago un aviso corto: "Modo de prueba: usa las tarjetas de prueba de Wompi, no se cobra plata de verdad". En "Tu plan", muestra el chip "Modo de prueba" si el plan guardado es de prueba.
5. **Guíame para las llaves de prueba:** escribe en `docs/pagos.md` los pasos, en simple:
   - Un adulto (mamá, papá o el facilitador) crea la cuenta en Wompi.
   - Copia las llaves de **prueba** (`pub_test_…` y el secreto de integridad de prueba).
   - Las pega en Vercel como `WOMPI_PUBLIC_KEY` y `WOMPI_INTEGRITY_SECRET`, y en `.env.local`.
   - Prueba el pago con las tarjetas de prueba de Wompi.
   - Cuando un adulto lo apruebe, cambia a las llaves `pub_prod_…`.
   Dímelo también paso a paso en el chat. Yo pego las llaves en Vercel; nunca me las pidas en el chat.
6. Prueba todo con un Wompi de mentira en tu computador (sin llaves reales). Revisa que un pago aprobado quede guardado una sola vez, que `/api/plan` lo encuentre aunque borre las cookies, y que un pago rechazado o con otro valor no se guarde.

**D · Destinatario:** Dueños de negocios pequeños en Colombia que pagan su plan de Vendora (Emprende, Negocio o Crece) y esperan que su plan no se pierda si cambian de celular.

**L · Límites:**
- No cambies los precios, los planes, el recorrido de pago que ya existe ni el modo simulado que funciona cuando no hay llaves de Wompi.
- No guardes datos de tarjetas ni de bancos. Vendora nunca los ve: los maneja Wompi.
- No mandes correos, nombres ni celulares a PostHog.
- Las claves de Wompi van solo en `.env.local` y en Vercel, nunca en el código ni en GitHub ni en el chat.
- Usa solo el stack del proyecto. Wompi ya está en el código; no agregues otras pasarelas.
- No publiques en Vercel sin mi permiso: deja todo en GitHub (main) para el próximo paquete.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En Supabase existe `planes_pagados` y nadie de afuera puede leerla.
- Con las llaves de prueba de Wompi en Vercel: pago con una tarjeta de prueba y entro a la app. El pago queda guardado en `planes_pagados` con modo `prueba`. Si abro la app en otro navegador con mi misma cuenta, entro sin volver a pagar.
- La pantalla de pago dice claramente que es modo de prueba.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push (y únelo a main). Explícame en 2 líneas qué cambió.

**Siguientes pasos (otros prompts, no ahora):**
- Aviso de Wompi (URL de eventos): que el plan se guarde aunque el cliente cierre la ventana antes de volver a Vendora.
- Quitar o proteger el atajo `/app#admin`, que deja entrar sin pagar, antes de cobrar de verdad.
- Pasar a llaves `pub_prod_` (cobro real) cuando un adulto tenga la cuenta de Wompi aprobada.
