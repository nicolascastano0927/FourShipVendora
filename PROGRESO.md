# Progreso del producto

Las skills de cada capa actualizan este archivo. Escribe `/mi-progreso` para ver dónde vas.

- [x] Capa 0 · La idea — `/ficha-de-producto`
- [x] Capa 1 · Mi producto en internet — `/capa-1-mi-landing`
- [x] Capa 2 · Cuentas de usuario (WorkOS) — `/capa-2-cuentas` · Login con Google funcionando en el link publicado
- [x] Pantalla principal (tiempo de producto) — `/coding-agent`
- [x] Capa 3 · Datos reales (Supabase) — `/capa-3-datos` · Datos en 8 tablas (negocios, productos, clientes, ventas, venta_productos, movimientos_inventario, gastos, mensajes), cada negocio ve solo lo suyo
- [ ] Capa 4 · Métricas (PostHog) — `/capa-4-metricas` · Construida: PostHog instalado, 4 eventos y panel "Vendora: cómo usan la app" (ver `docs/metricas.md`). Falta verla funcionando en el link publicado.
- [ ] Capa 5 · Agente de voz (ElevenLabs) — `/capa-5-voz` · Construida: "Vendora · Asesora" (voz colombiana, español) en todas las pantallas: bienvenida, iniciar sesión, la app y el pago. Responde con los precios nuevos, lleva a la persona a planes, pago, demo o secciones (herramienta "redirigir") y da el WhatsApp de ayuda +57 310 626 3298. Ver `docs/agente-de-voz.md`. Falta hacerle una pregunta en el link publicado.
- [ ] Pitch — `/pitch`

## Link publicado

https://four-ship-vendora.vercel.app

## Prompts

Cada idea pasa por `/coding-agent` y su prompt queda en la carpeta `prompts/`.

## Notas

- Pendiente: Vercel llegó al límite de 100 publicaciones del día (16 dic). Hacer "Redeploy" en Vercel (publica las Capas 3 y 4) y después borrar el puente temporal `datos_negocio` en Supabase.
- Publicamos por paquetes para no gastar las 100 publicaciones diarias de Vercel: ver `docs/publicar.md`.
