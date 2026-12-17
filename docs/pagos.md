# Pagos de Vendora (Wompi)

Vendora cobra los planes con **Wompi**, una pasarela de pagos colombiana (tarjeta, PSE, Nequi y otros).
Vendora nunca ve ni guarda datos de tarjetas ni de bancos: eso lo maneja Wompi.

## Cómo funciona

1. La persona escoge su plan y toca "Ir a pagar". Se abre la ventana segura de Wompi.
2. Cuando Wompi dice que el pago está **aprobado** y el valor coincide, Vendora lo guarda en la tabla
   `planes_pagados` de Supabase: quién pagó, plan, ciclo, valor, fecha de pago, fecha en que vence,
   referencia de Wompi, método y modo (`prueba` o `real`). El mismo pago nunca se guarda dos veces.
3. Cada vez que la persona entra, `/api/plan` busca su último plan que no ha vencido en esa tabla.
   Por eso, si cambia de celular o borra el historial, sigue entrando sin volver a pagar.
4. El navegador guarda además una copia sellada (la cookie `vd-plan`) solo como respaldo:
   si Supabase no respondiera en el momento del pago, la persona entra igual, y la próxima vez
   que entre se guarda en la tabla.

Sin llaves de Wompi, la app usa el **modo simulado** de siempre: no se cobra nada y se pueden
probar todos los pasos del pago.

## Paso a paso: activar el cobro en modo prueba

En modo prueba se usa Wompi de verdad, pero con tarjetas de mentira: **no se mueve plata**.

1. **Un adulto crea la cuenta en Wompi** (mamá, papá o el facilitador). Wompi pide cédula y una
   cuenta bancaria, porque ahí llegaría la plata cuando se cobre de verdad.
2. En el panel de Wompi, en la parte de desarrolladores, cambia a **modo Pruebas (Sandbox)** y copia:
   - la **llave pública** de prueba (empieza por `pub_test_`);
   - el **secreto de integridad** de prueba (empieza por `test_integrity_`).
3. Pégalas en **Vercel**: proyecto `four-ship-vendora` → Settings → Environment Variables.
   - `WOMPI_PUBLIC_KEY` = la llave `pub_test_…`
   - `WOMPI_INTEGRITY_SECRET` = el secreto `test_integrity_…`
   Escoge los ambientes Production y Preview, y guarda.
4. Para probar en tu computador, ponlas también en `.env.local` (ese archivo nunca se sube a GitHub).
5. Publica la app (con permiso) y prueba un pago. En la pantalla de pago verás el aviso
   "Modo de prueba: usa las tarjetas de prueba de Wompi, no se cobra plata de verdad".
   Usa las tarjetas de prueba que muestra Wompi en su documentación de Sandbox
   (por ejemplo, 4242 4242 4242 4242 para un pago aprobado y 4111 1111 1111 1111 para uno rechazado).
6. Revisa en Supabase, tabla `planes_pagados`, que el pago quedó con modo `prueba`.
   Abre la app en otro navegador con tu misma cuenta: debes entrar sin volver a pagar.

**Nunca** pegues las llaves en el chat, en el código ni en GitHub.

## Cuando un adulto lo apruebe: cobro real

1. Wompi debe tener la cuenta del negocio aprobada para producción.
2. Cambia en Vercel las dos variables por las llaves de **producción**
   (`pub_prod_…` y `prod_integrity_…`) y vuelve a publicar.
3. Desde ese momento los pagos son de verdad y quedan con modo `real`.

Antes de cobrar de verdad, falta:

- Que Wompi avise a Vendora de cada pago (URL de eventos), por si el cliente cierra la ventana
  antes de volver a la app.
- Quitar o proteger el atajo `/app#admin`, que deja entrar sin pagar.
