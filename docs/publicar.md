# Cómo publicamos Vendora

Vercel (plan gratis) permite **100 publicaciones al día**. El 16 de diciembre se acabaron, así que ahora publicamos por paquetes.

## La regla

1. **GitHub siempre:** cada cambio que funcione se guarda y se une a `main`.
2. **Vercel no publica solo:** `vercel.json` tiene la publicación automática apagada. Lo que llega a `main` se acumula.
3. **Publicamos un paquete grande, a mano**, cuando el equipo lo decide (por ejemplo, una o dos veces al día, o antes de mostrar el producto).
4. Solo publica quien tenga el permiso del equipo. Claude no publica en Vercel sin permiso.

## Cómo publicar un paquete

En vercel.com → proyecto **four-ship-vendora** → **Deployments** → **Create Deployment** → rama `main`.
O pídeselo a Claude: "publica main en Vercel".

Antes de publicar:
- `npm run build` sin errores.
- Las variables nuevas ya están en Vercel (Settings → Environment Variables).

## Variables de entorno en Vercel

| Variable | Para qué |
|---|---|
| `WORKOS_*`, `NEXT_PUBLIC_WORKOS_REDIRECT_URI` | Cuentas (entrar con Google) |
| `SUPABASE_URL`, `SUPABASE_SECRET_KEY` | Datos del negocio (8 tablas) |
| `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST` | Métricas (ver `docs/metricas.md`) |
