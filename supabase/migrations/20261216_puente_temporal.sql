-- Puente temporal mientras Vercel publica la versión nueva (el plan gratis llegó a 100 publicaciones del día).
-- La versión vieja guarda en datos_negocio y el disparador reparte los datos en las 8 tablas.
-- Cuando la versión nueva esté publicada, se puede borrar:
--   drop table public.datos_negocio; drop function public._puente_datos_negocio();
create table public.datos_negocio (
  user_id text primary key,
  datos jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);
alter table public.datos_negocio enable row level security;

create or replace function public._puente_datos_negocio() returns trigger
language plpgsql set search_path = '' as $$
begin
  perform public.guardar_negocio(new.user_id, new.datos);
  return new;
end $$;
revoke execute on function public._puente_datos_negocio() from public, anon, authenticated;

create trigger puente_a_tablas after insert or update on public.datos_negocio
for each row execute function public._puente_datos_negocio();
