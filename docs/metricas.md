# Métricas de Vendora (PostHog) · Capa 4

PostHog es el "contador de nuestro local": nos dice cuánta gente entra a Vendora y qué toca.

## Dónde ver los datos

- Proyecto de PostHog: **Vendora** (organización **FourShip**)
- Panel: **"Vendora: cómo usan la app"**
  https://us.posthog.com/project/818307/dashboard/2516016

| Gráfica | Qué responde |
|---|---|
| Negocios que registran ventas cada semana | ¿Cuántos negocios venden con Vendora cada semana? (meta de la ficha: más del 70 %) |
| Pantallas más usadas | ¿Qué pantallas usan más? (inicio, clientes, inventario, cuentas…) |
| Ajustes de inventario y mensajes a clientes | ¿Cuántas veces ajustan el inventario o le escriben a un cliente? |
| Embudo de compra | ¿Cuántos escogen un plan, cuántos tocan Pagar y cuántos terminan pagando? |
| Ventas por tipo de negocio | ¿Cuántas ventas y cuánta plata registra cada tipo (ropa, mascotas, cosmética…)? |
| Plata vendida con Vendora cada semana | ¿Cuánta plata pasa por Vendora cada semana? (suma del total de las ventas) |
| Camino de una cuenta nueva | De iniciar sesión → terminar la configuración → primera venta → pagar el plan: ¿dónde se quedan? |
| Negocios activos por tipo | ¿Cuántos negocios de cada tipo vendieron al menos una vez en la semana? |

Los datos pueden tardar un par de minutos en aparecer.

## Qué se mide

Además de visitas y clics (automáticos), la app manda estos eventos:

| Evento | Cuándo pasa | Qué datos lleva |
|---|---|---|
| `venta_registrada` | Al registrar una venta | total, productos, unidades, forma de pago, canal, si tiene cliente |
| `pantalla_abierta` | Al abrir una pantalla de la app | nombre de la pantalla |
| `inventario_ajustado` | Al sumar o restar unidades, o editar un producto | cambio (+1, −2…), motivo |
| `mensaje_cliente` | Al escribirle a un cliente por WhatsApp | tipo de mensaje (plantilla) |
| `plan_escogido` | Al tocar "Escoger plan" (en la bienvenida o en la app) | plan, ciclo, desde dónde |
| `pago_iniciado` | Al tocar "Pagar" con sus datos llenos | plan, ciclo, método de pago |
| `pago_exitoso` | Cuando el pago queda confirmado | plan, ciclo, valor, tipo de pago |
| `demo_abierto` | Al entrar al demo de Moda Valentina | desde dónde (bienvenida o app) |
| `recorrido_paso` | Al ver cada paso del recorrido guiado | número y nombre del paso |
| `recorrido_terminado` | Al llegar al último paso del recorrido | — |
| `demo_salir` | Al salir del demo | paso del recorrido en el que iba |
| `ia_llave_creada` | Al crear una llave en Conexiones → Conecta tu IA | cuántas llaves tiene ahora (nunca la llave ni su nombre) |
| `ia_llave_borrada` | Al borrar una llave | cuántas llaves le quedan |
| `configuracion_paso` | Al terminar cada paso de la configuración inicial | solo el número del paso |
| `configuracion_terminada` | Al tocar "Empezar a usar Vendora" al final de la configuración | — |
| `asistente_voz_abierto` | Al empezar a hablar o escribir con la asesora de voz | desde dónde: bienvenida, iniciar_sesion o app (nunca lo que dice la persona) |
| `asistente_voz_redirige` | Cuando la asesora lleva a la persona a otra parte o a WhatsApp | destino y desde dónde (nunca lo que dice la persona) |
| `asistente_voz_tarea` | Cuando la asesora guarda algo en la app | solo el tipo: cliente, producto, proveedor o gasto (nunca nombres, celulares ni valores) |
| `asistente_minimizado` | Al tocar el botón "–" que achica la asesora a una bolita | desde dónde: bienvenida, entrar o app |
| `instagram_clic` | Al tocar el botón de Instagram (@fourshipvendora), que solo sale en la bienvenida | desde dónde: bienvenida |

## Datos del negocio (características)

Cuando alguien entra con su cuenta, la app le pone a la persona en PostHog estas 3 características, y viajan con todos sus eventos. Así cualquier gráfica se puede separar por tipo de negocio o por plan:

| Característica | Valores | Para qué sirve |
|---|---|---|
| `tipo_negocio` | ropa, mascotas, cosmetica… o `sin_escoger` | Comparar cómo usan Vendora los distintos tipos de negocio |
| `plan` | negocio, prueba, prueba_vencida o `sin_plan` | Ver quién paga, quién está en la prueba gratis y a quién se le venció |
| `configuracion_lista` | sí / no | Saber quién terminó la configuración inicial |

Se actualizan solas: al entrar, al terminar la configuración, al cambiar el tipo en Configuración y al pagar. Se mandan con `vmetNegocio({...})` (en `/metricas.js`) y en el demo no se manda nada.

Dentro del demo solo se mandan los eventos `demo_*` y `recorrido_*`: las ventas y clics de Moda Valentina no se cuentan como uso real.

## Privacidad

- **Nunca** mandamos nombres, correos ni celulares a PostHog.
- Los textos de la página se ocultan y la grabación de pantalla está apagada.
- A cada negocio se le reconoce solo por su id interno de la cuenta (WorkOS).
- De cada negocio solo mandamos el tipo, el plan y si terminó la configuración. Nunca el nombre del negocio, la ciudad, ni nombres de clientes o productos.

## Cómo está hecho

- `src/app/metricas.js/route.ts`: sirve `/metricas.js`, que carga PostHog. Lo usan `public/vendora.html` y `public/inicio.html`.
- Los eventos se mandan con `vmet('nombre_del_evento', { ...datos })` dentro de `public/vendora.html`.
- Variables de entorno (en `.env.local` y en Vercel): `NEXT_PUBLIC_POSTHOG_KEY` y `NEXT_PUBLIC_POSTHOG_HOST`. La clave es pública por diseño: solo sirve para enviar datos, no para leerlos.

## Para agregar un evento nuevo

1. Busca en `public/vendora.html` el lugar donde pasa la acción.
2. Agrega `if(window.vmet)vmet('mi_evento',{dato:valor})`, sin datos personales.
3. Agrega la fila en la tabla de arriba.
