-- Prueba gratis de Vendora: una sola por cuenta.
-- Guarda cuándo empezó la prueba de cada persona (su cuenta de WorkOS). Como vive en el servidor,
-- borrar el navegador o cambiar de celular no la reinicia.
-- Solo el servidor la lee y la escribe (clave secreta); el navegador no tiene acceso.

create table if not exists public.pruebas_gratis (
  user_id text primary key,                    -- la cuenta de WorkOS
  inicio timestamptz not null default now()    -- cuándo empezó la prueba
);

alter table public.pruebas_gratis enable row level security;
revoke all on public.pruebas_gratis from anon, authenticated;
