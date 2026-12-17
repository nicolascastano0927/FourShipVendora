-- Planes pagados con Wompi: el "libro de recibos" de Vendora.
-- Así, si el cliente cambia de celular o borra el historial, su plan sigue ahí.
-- Nunca se guardan datos de tarjetas ni de bancos: eso lo maneja Wompi.
-- Igual que las demás tablas: RLS encendido y sin políticas. Solo el servidor (clave secreta) la usa.

create table if not exists public.planes_pagados (
  id bigint generated always as identity primary key,
  user_id text not null,                       -- quién pagó (su cuenta de WorkOS)
  plan text not null,                          -- emprende, negocio o crece
  ciclo text not null,                         -- mes o anual
  valor integer not null,                      -- cuánto pagó, en pesos
  pagado timestamptz not null default now(),   -- fecha del pago
  vence timestamptz not null,                  -- hasta cuándo puede usar la app
  ref_wompi text not null unique,              -- número del pago en Wompi (el mismo pago no se guarda dos veces)
  metodo text,                                 -- tarjeta, pse, nequi…
  modo text not null,                          -- prueba o real
  constraint planes_pagados_plan check (plan in ('emprende', 'negocio', 'crece')),
  constraint planes_pagados_ciclo check (ciclo in ('mes', 'anual')),
  constraint planes_pagados_valor check (valor > 0),
  constraint planes_pagados_modo check (modo in ('prueba', 'real')),
  constraint planes_pagados_vence check (vence > pagado)
);

create index if not exists planes_pagados_user_vence on public.planes_pagados (user_id, vence desc);

alter table public.planes_pagados enable row level security;
revoke all on public.planes_pagados from anon, authenticated;
