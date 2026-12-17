# Ficha del producto: Vendora

## La frase
Vendora es la app todo en uno para dueños de negocios que venden productos que les permite manejar todo su negocio desde un solo lugar —ventas, clientes, inventario, cuentas, mensajes, ventas en línea y envíos— para que vendan más, no se les pierda nada y sepan cuánto ganan de verdad.

## El problema
Un negocio pequeño hoy se maneja con muchas cosas sueltas que no se hablan entre sí:

- Las ventas se anotan en un cuaderno, en la calculadora o en ninguna parte.
- Los clientes están regados en los contactos del celular. Nadie sabe quién compra seguido, quién dejó de venir ni a quién escribirle.
- El inventario se cuenta a ojo. Se acaban productos sin darse cuenta, o se vende algo que ya no hay.
- La plata no se ve: el dueño no sabe si este mes gana o pierde hasta que el contador hace la cuenta, si la hace.
- Vender por internet y enviar es otro trabajo aparte: publicar en cada plataforma, cotizar transportadoras y hacer guías a mano.
- Las fechas importantes (prima, Navidad, regreso a clases) pasan sin prepararse.

**Lo que pierde:** tiempo, clientes que no vuelven, productos que se agotan, ventas que no se hacen y plata que no sabe en qué se le fue.

## Para quién es
Dueños de negocios que venden productos, desde un local pequeño hasta un negocio con varias vendedoras, de cualquier edad (la app es fácil incluso para quien no sabe de tecnología). Empezamos con: ropa y calzado, mascotas, cosmética, suplementos, repuestos de motos y ópticas, en Medellín y Bogotá.

**Cómo lo resuelven hoy:** cuaderno o Excel, WhatsApp a mano, cada plataforma por separado y el contador a fin de mes.

## La acción principal (función estrella del MVP)
Registrar una venta en 3 pasos (quién compra, qué lleva y cómo paga) y que todo el negocio se actualice solo: el inventario se descuenta, el cliente queda en su grupo, las cuentas suman y el panel de inicio muestra cómo va el mes.

## Todo lo que puede hacer el dueño dentro de Vendora
- **Ver cómo va su negocio (Inicio):** ventas del mes, ganancia bruta, ticket promedio, meta del mes con proyección de cierre, ventas de los últimos 30 días, dinero recuperado, tareas recomendadas del día, clientes que se están yendo, clientes por grupo, lo más vendido y el calendario de fechas de venta.
- **Registrar ventas:** en 3 pasos, con cualquier forma de pago (efectivo, tarjeta, Nequi o Daviplata, Bre-B o link de pago), autorización de datos del cliente (Ley 1581) y opción de factura electrónica.
- **Conocer a sus clientes:** grupos automáticos (VIP, frecuente, nuevo, en riesgo, perdido, ocasional), historial de compras, gasto promedio, tasa de recompra y clientes nuevos por mes.
- **Manejar el inventario:** buscar y filtrar productos, sumar o restar unidades, agregar productos (talla, unidades, mínimo, precio y costo), alertas de "por agotarse" y "agotado", pedir al proveedor, ver la plata guardada en inventario y el historial de movimientos.
- **Llevar las cuentas:** ganancias y pérdidas del mes, presupuesto y punto de equilibrio, ventas por canal, cómo le pagan, en qué se va la plata, margen de cada producto, fechas que mueven la caja y ganancia o pérdida de los últimos 6 meses.
- **Hacer que los clientes vuelvan:** mensajes de WhatsApp listos según el tipo de negocio y el momento (cumpleaños, temporada, "se le acaba el producto"), con resultados en pesos.
- **Vender en línea:** tienda física, MercadoLibre, Shopify y catálogo de WhatsApp e Instagram con un solo inventario, y estadísticas de pedidos en línea.
- **Enviar pedidos:** comparar transportadoras, crear la guía, avisar al cliente y ver estadísticas de envíos.
- **Conectar lo que ya usa:** WhatsApp (mensajes listos para sus clientes), Google Calendar (su agenda y las fechas que más venden), Excel y Google Sheets (cargar productos y clientes), su perfil de Instagram y su propia IA (Claude, ChatGPT u otra) para preguntarle cómo va el negocio. Solo aparece lo que funciona de verdad; las demás conexiones llegan una por una (ver "Qué sigue").
- **Usarla fácil, a cualquier edad:** letra grande con un botón, botones grandes, modo claro y oscuro, funciona en el celular y tiene ayuda por WhatsApp (+57 310 626 3298 o +57 300 420 8511) y una asesora de voz en todas las pantallas que, dentro de la app, también agrega clientes, productos, proveedores y gastos cuando se lo pides. Instagram: @fourshipvendora.

En el MVP se trabaja con datos propios del negocio. Las conexiones externas que aún no funcionan no se muestran: se hacen de verdad después, una por una.

## Pantallas (del boceto)
Boceto: prototipo navegable de Vendora, con la app, la página de venta y el plan de negocio.

1. Lo que ve alguien al entrar: el inicio con cómo va el mes (ventas, ganancia, meta), las tareas del día, lo más vendido y el calendario de ventas.
2. La acción principal: "Registrar venta" en 3 pasos: quién compra, qué lleva y cómo paga.
3. Qué pasa después: la venta se guarda y todo se actualiza solo: el inventario se descuenta (y avisa si algo se está acabando), el cliente queda en su grupo, las cuentas del mes suman y el inicio muestra el nuevo total.

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** la página de venta: "Tus clientes vuelven. Tus ventas crecen.", garantía de 60 días, cómo funciona, para quién es, conexiones, "fácil para todos", precios (un solo plan, Negocio, con todas las funciones: $99.900 al mes o $999.000 al año; prueba gratis de 7 días (una por cuenta, con lo básico) y después se paga para seguir) y preguntas frecuentes.
- **Cuentas (WorkOS):** el dueño entra con su cuenta de Google ("Entrar con Google", sin contraseñas). Cada negocio ve solo lo suyo.
- **Datos (Supabase):** se guardan ventas (qué, a quién, cuánto, cómo pagó y cuándo), clientes (nombre, celular, qué le gusta y si autorizó mensajes), productos e inventario (unidades, mínimo, precio y costo), movimientos de inventario, gastos del mes y mensajes enviados. Con eso se calculan el panel, los grupos de clientes, las alertas de inventario y las cuentas. Cada negocio ve solo sus datos.
- **Métricas (PostHog):** (1) cuántos negocios registran ventas cada semana (meta: más del 70 %); (2) qué pantallas usan más (inicio, clientes, inventario, cuentas); (3) cuántas veces ajustan el inventario o le escriben a un cliente. Sin nombres ni celulares.
- **Agente de voz (ElevenLabs):** un asistente tipo servicio al cliente que responde las preguntas de abajo.

## Marca
- Nombre: Vendora
- Colores: principal #12352B (verde bosque: confianza y seriedad) · secundario #7FD3B0 (verde menta: crecimiento y frescura). Acento #0E6B52 en botones y naranja #E8833A solo para alertas.
- Estilo: claro, cercano y sin palabras técnicas. Botones grandes, modo de letra grande y tono de "te ayudamos a manejar y hacer crecer tu negocio". Letras Space Grotesk para títulos e Inter para textos.

## Ruta por capas
- Capa 1 · Landing: la página de venta de Vendora con su marca, publicada en Vercel.
- Capa 2 · Cuentas: "Entrar con Google" con WorkOS para el dueño del negocio.
- Pantalla principal (tiempo de producto): inicio, registrar venta, clientes e inventario con datos de ejemplo.
- Capa 3 · Datos: ventas, clientes, productos, movimientos de inventario y gastos en Supabase; el panel, los grupos de clientes, las alertas de inventario y las cuentas se calculan con datos reales.
- Capa 4 · Métricas: eventos de PostHog al registrar una venta, al abrir cada pantalla, al ajustar el inventario y al escribirle a un cliente.
- Capa 5 · Agente de voz: asistente de ElevenLabs que responde las preguntas frecuentes.

## Qué sigue (fuera del MVP)
- Conexiones reales, una por una y con botón "Iniciar sesión con…" (Vendora nunca pide contraseñas de otras apps): primero Shopify (ventas y productos para el estudio de mercado y las sugerencias), después MercadoLibre, Tiendanube y WooCommerce (publicar y sincronizar inventario), transportadoras y Mercado Envíos, pagos con Wompi, Bold y Mercado Pago, factura electrónica con Alegra o Siigo, y crédito para inventario.
- API oficial de WhatsApp para mensajes programados (al inicio se usan enlaces gratuitos).
- Invitar vendedoras con un enlace (sin acceso a Cuentas ni Conexiones), varias sedes y comisiones.
- Cargar clientes y productos desde Excel, Google Sheets o los contactos del celular.
- Cobros de los planes y medir cancelaciones al mes (meta: menos del 4 %).
- Agente de voz con los datos del negocio ("¿cuánto vendí hoy?", "¿qué se me está acabando?", "¿estoy ganando o perdiendo este mes?").
- Crédito para inventario con aliados financieros (año 2).
- Otros tipos de negocio y otros países (Perú, México).
- Servicio: el primer día alguien del equipo acompaña en persona, carga clientes y productos y deja la app instalada en el celular.

## Preguntas que responde el agente de voz
1. ¿Qué puedo hacer con Vendora?
2. ¿Necesito saber de tecnología para usarla?
3. ¿Con qué se conecta? ¿Tengo que cambiar mi sistema de facturas o mi datáfono?
4. ¿Qué pasa con los datos de mi negocio y de mis clientes?
5. ¿Cuánto cuesta y puedo cancelar cuando quiera?
