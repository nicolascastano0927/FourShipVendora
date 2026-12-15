# Ficha del producto: Vendora

## La frase
Vendora hace que los clientes de tu negocio vuelvan a comprar: les escribe por WhatsApp en el momento justo, vende en MercadoLibre y Shopify con un solo inventario, envía los pedidos y te muestra en pesos cuánto recuperaste.

## El problema
- Los clientes están regados en los contactos del celular, un cuaderno o un Excel.
- La dueña escribe por WhatsApp a mano y solo cuando se acuerda. Casi nunca sabe a quién escribirle.
- Sube los productos uno por uno a MercadoLibre o Instagram y lleva el inventario en varios lados. A veces vende algo que ya no tiene.
- Cotiza transportadoras por separado y hace las guías a mano.
- No sabe cuánto gana de verdad: la cuenta la hace el contador cada mes, si la hace.

**Lo que pierde:** clientes que compraron una vez y no volvieron, sin darse cuenta.

## Para quién es
Dueños de negocios de todo tipo y tamaño, desde una tienda de barrio hasta una cadena con varias sedes, que tienen clientes que repiten. Por ejemplo: boutiques, tiendas de mascotas, cosmética, suplementos, repuestos, ópticas, restaurantes, peluquerías y cualquier negocio que quiera que sus clientes vuelvan. Empezamos por Medellín y Bogotá.

## La acción principal (función estrella del MVP)
Escribirle por WhatsApp a un cliente que se está yendo, con el mensaje ya listo, en un solo toque.

Todo lo demás sirve a esa acción: registrar ventas alimenta la lista de clientes, y los envíos (más adelante) permiten que el cliente compre sin ir a la tienda.

## Pantallas (del boceto)
Boceto: prototipo navegable de Vendora (app, página de venta y plan de negocio).

1. Lo que ve alguien al entrar: el inicio con el dinero recuperado este mes y la lista de clientes que se están yendo.
2. La acción principal: la lista de clientes agrupados (VIP, frecuente, nuevo, en riesgo, perdido). Toca "Escribir por WhatsApp" y se abre WhatsApp con el mensaje listo según lo que esa persona compra.
3. Qué pasa después: el cliente queda marcado "Enviado ✓". Si compra después, la venta se registra en 3 pasos (quién compra, qué lleva, cómo paga) y suma al dinero recuperado.

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** la página de venta: "Tus clientes vuelven. Tus ventas crecen.", cómo funciona, para quién es, precios y preguntas frecuentes.
- **Cuentas (WorkOS):** la dueña entra con su cuenta de Google ("Entrar con Google", sin contraseñas). Cada negocio ve solo lo suyo.
- **Datos (Supabase):** se guardan clientes (nombre, celular, qué le gusta y si autorizó mensajes según la Ley 1581), ventas (a quién, cuánto y cuándo) y mensajes enviados (a quién y cuándo). Si un cliente compra después de un mensaje, cuenta como dinero recuperado. Cada negocio ve solo sus datos.
- **Métricas (PostHog):** uso semanal: cuántos negocios registran ventas y tocan "Escribir por WhatsApp" cada semana (meta: más del 70 %). Sin nombres ni celulares. El dinero recuperado se calcula con los datos y se ve en el panel (meta: más de 3 veces lo que paga el negocio).
- **Agente de voz (ElevenLabs):** un asistente tipo servicio al cliente que responde las 5 preguntas de abajo.

## Marca
- Nombre: Vendora
- Colores: principal #12352B (verde bosque: confianza y seriedad) · secundario #7FD3B0 (verde menta: crecimiento y frescura). Acento #0E6B52 en botones y naranja #E8833A solo para alertas.
- Estilo: claro, cercano y sin palabras técnicas. Botones grandes, modo de letra grande y tono de "te ayudamos a vender más". Letras Space Grotesk para títulos e Inter para textos.

## Ruta por capas
- Capa 1 · Landing: la página de venta de Vendora con su marca, publicada en Vercel.
- Capa 2 · Cuentas: "Entrar con Google" con WorkOS para la dueña del negocio.
- Pantalla principal (tiempo de producto): lista de clientes en riesgo con "Escribir por WhatsApp" (enlace que abre WhatsApp con el mensaje listo), con datos de ejemplo.
- Capa 3 · Datos: clientes, ventas y mensajes guardados en Supabase; cálculo de clientes en riesgo y del dinero recuperado.
- Capa 4 · Métricas: eventos de PostHog al registrar una venta y al tocar "Escribir por WhatsApp".
- Capa 5 · Agente de voz: asistente de ElevenLabs que responde las preguntas frecuentes.

## Qué sigue (fuera del MVP)
- Invitar vendedores con un enlace por WhatsApp o correo; varias sedes y comisiones por vendedora.
- Cargar clientes y productos desde Excel o los contactos del celular.
- API oficial de WhatsApp para envíos masivos y saber quién respondió (al inicio se usan enlaces gratuitos).
- MercadoLibre y Shopify con un solo inventario (productos, inventario y precios).
- Envíos: comparar transportadoras y crear guías en un clic.
- Cuentas del negocio: ganancias, pérdidas y gastos.
- Cobros y planes (Empieza, Crece, Pro) y medir cancelaciones al mes (meta: menos del 4 %).
- Punto de venta completo con factura electrónica propia (al inicio se conecta con Alegra o Siigo).
- Más conexiones: Tiendanube, WooCommerce, Bold y otros, en el orden en que los pidan los clientes.
- Agente de voz más completo (por ejemplo: "¿a quién le escribo hoy?").
- Crédito para inventario con aliados financieros (año 2).
- Otros nichos y otros países.
- Servicio: el primer día alguien del equipo acompaña en persona, carga clientes y productos y deja la app instalada en el celular.

## Preguntas que responde el agente de voz
1. ¿Necesito saber de tecnología para usar Vendora?
2. ¿Cómo sabe Vendora a qué clientes escribirles?
3. ¿Qué pasa con los datos de mis clientes?
4. ¿Cuánto cuesta y puedo cancelar cuando quiera?
5. ¿Cómo sé cuánta plata recuperé?
