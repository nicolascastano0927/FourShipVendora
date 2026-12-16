-- Llaves para conectar la IA de cada negocio (Claude, ChatGPT u otra) por MCP.
-- Nunca se guarda la llave en claro: solo su "huella" (SHA-256). Si alguien viera esta tabla,
-- no podría usar las llaves. Cada negocio puede tener máximo 5.
-- Igual que las demás tablas: RLS encendido y sin políticas. Solo el servidor (clave secreta) la usa.

create table if not exists public.llaves_ia (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  nombre text not null default 'Mi IA',
  huella text not null unique,
  creada timestamptz not null default now(),
  ultimo_uso timestamptz,
  constraint llaves_ia_nombre_largo check (char_length(nombre) between 1 and 40),
  constraint llaves_ia_huella_formato check (huella ~ '^[0-9a-f]{64}$')
);

create index if not exists llaves_ia_user_id on public.llaves_ia (user_id);

alter table public.llaves_ia enable row level security;
revoke all on public.llaves_ia from anon, authenticated;

-- Máximo 5 llaves por negocio.
create or replace function public._limite_llaves_ia()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.user_id));
  if (select count(*) from public.llaves_ia where user_id = new.user_id) >= 5 then
    raise exception 'limite_llaves' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke all on function public._limite_llaves_ia() from public, anon, authenticated;

drop trigger if exists limite_llaves_ia on public.llaves_ia;
create trigger limite_llaves_ia
  before insert on public.llaves_ia
  for each row execute function public._limite_llaves_ia();
