-- Capa 3 · Vendora guarda los datos del negocio en varias tablas.
-- Cada tabla lleva user_id (la cuenta de WorkOS) y tiene RLS activado sin políticas:
-- nadie puede leerlas desde el navegador, solo el servidor con la clave secreta.
-- Columna "orden": la posición del dato en la app. Columna "extra": cualquier otro dato que no tenga columna propia.

-- ---------- ayudantes: convierten un valor sin romper el guardado ----------
create or replace function public._txt(j jsonb) returns text language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(j) = 'string' then j #>> '{}' end $$;

create or replace function public._num(j jsonb) returns numeric language plpgsql immutable set search_path = '' as $$
begin
  if jsonb_typeof(j) = 'number' then return (j #>> '{}')::numeric; end if;
  if jsonb_typeof(j) = 'string' and (j #>> '{}') ~ '^\s*-?[0-9]+(\.[0-9]+)?\s*$' then return (j #>> '{}')::numeric; end if;
  return null;
exception when others then return null;
end $$;

create or replace function public._int(j jsonb) returns bigint language plpgsql immutable set search_path = '' as $$
declare n numeric := public._num(j);
begin
  if n is null or n <> trunc(n) then return null; end if;
  return n::bigint;
exception when others then return null;
end $$;

create or replace function public._bool(j jsonb) returns boolean language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(j) = 'boolean' then (j #>> '{}')::boolean end $$;

create or replace function public._ts(j jsonb) returns timestamptz language plpgsql stable set search_path = '' as $$
begin
  if jsonb_typeof(j) <> 'string' then return null; end if;
  return (j #>> '{}')::timestamptz;
exception when others then return null;
end $$;

create or replace function public._iso(t timestamptz) returns text language sql immutable set search_path = '' as $$
  select to_char(t at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') $$;

-- Lo que no se pudo poner en su columna se queda en "extra", para no perder nada.
create or replace function public._resto(obj jsonb, guardado jsonb) returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(jsonb_object_agg(e.key, e.value), '{}'::jsonb)
  from jsonb_each(obj) e
  where not (guardado ? e.key and jsonb_typeof(guardado -> e.key) <> 'null') $$;

-- ---------- las tablas ----------
create table public.negocios (
  user_id text primary key,
  nombre text, dueno text, ciudad text, tipo text,
  meta_mes numeric,
  otros jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);
comment on table public.negocios is 'Datos generales de cada negocio (una fila por cuenta). "otros" guarda gastos fijos, categorías, empleados, envíos y conexiones.';

create table public.productos (
  user_id text not null references public.negocios(user_id) on delete cascade,
  orden int not null,
  id bigint, nombre text, categoria text, variante text,
  unidades numeric, minimo numeric, precio numeric, costo numeric,
  extra jsonb not null default '{}'::jsonb,
  primary key (user_id, orden)
);
comment on table public.productos is 'Inventario: unidades, mínimo para avisar "por agotarse", precio y costo.';

create table public.clientes (
  user_id text not null references public.negocios(user_id) on delete cascade,
  orden int not null,
  id bigint, nombre text, celular text, correo text, que_le_gusta text,
  autorizo_mensajes boolean, creado timestamptz,
  extra jsonb not null default '{}'::jsonb,
  primary key (user_id, orden)
);
comment on table public.clientes is 'Clientes del negocio y si autorizaron mensajes (Ley 1581).';

create table public.ventas (
  user_id text not null references public.negocios(user_id) on delete cascade,
  orden int not null,
  id bigint, fecha timestamptz, cliente_id bigint,
  total numeric, costo numeric, forma_pago text, canal text, factura text,
  extra jsonb not null default '{}'::jsonb,
  primary key (user_id, orden)
);
comment on table public.ventas is 'Cada venta registrada: cuándo, a quién, cuánto y cómo pagó.';

create table public.venta_productos (
  user_id text not null,
  venta_orden int not null,
  orden int not null,
  venta_id bigint, producto_id bigint, nombre text,
  cantidad numeric, precio numeric, costo numeric,
  extra jsonb not null default '{}'::jsonb,
  primary key (user_id, venta_orden, orden),
  foreign key (user_id, venta_orden) references public.ventas(user_id, orden) on delete cascade
);
comment on table public.venta_productos is 'Qué productos se llevó cada venta.';

create table public.movimientos_inventario (
  user_id text not null references public.negocios(user_id) on delete cascade,
  orden int not null,
  fecha timestamptz, producto_id bigint, nombre text, cambio numeric, motivo text,
  extra jsonb not null default '{}'::jsonb,
  primary key (user_id, orden)
);
comment on table public.movimientos_inventario is 'Historial del inventario: cuántas unidades entraron o salieron y por qué.';

create table public.gastos (
  user_id text not null references public.negocios(user_id) on delete cascade,
  orden int not null,
  id bigint, fecha timestamptz, categoria text, descripcion text, valor numeric,
  forma_pago text, recibo text, proveedor text, empleado_id bigint, gasto_fijo text,
  extra jsonb not null default '{}'::jsonb,
  primary key (user_id, orden)
);
comment on table public.gastos is 'En qué se va la plata: cada gasto pagado.';

create table public.mensajes (
  user_id text not null references public.negocios(user_id) on delete cascade,
  orden int not null,
  id bigint, fecha timestamptz, cliente_id bigint,
  extra jsonb not null default '{}'::jsonb,
  primary key (user_id, orden)
);
comment on table public.mensajes is 'Mensajes de WhatsApp enviados a clientes.';

alter table public.negocios enable row level security;
alter table public.productos enable row level security;
alter table public.clientes enable row level security;
alter table public.ventas enable row level security;
alter table public.venta_productos enable row level security;
alter table public.movimientos_inventario enable row level security;
alter table public.gastos enable row level security;
alter table public.mensajes enable row level security;

-- ---------- guardar: reparte los datos de la app en las tablas (todo o nada) ----------
create or replace function public.guardar_negocio(p_user text, p_datos jsonb) returns timestamptz
language plpgsql set search_path = '' as $$
declare
  cfg jsonb := coalesce(p_datos -> 'cfg', '{}'::jsonb);
  ahora timestamptz := now();
  g jsonb;
begin
  if p_user is null or p_user = '' or jsonb_typeof(p_datos) <> 'object' then
    raise exception 'datos inválidos';
  end if;

  delete from public.negocios where user_id = p_user;  -- borra también las filas de las otras tablas

  g := jsonb_build_object('negocio', public._txt(cfg->'negocio'), 'dueno', public._txt(cfg->'dueno'),
         'ciudad', public._txt(cfg->'ciudad'), 'tipo', public._txt(cfg->'tipo'), 'meta', public._num(cfg->'meta'));
  insert into public.negocios (user_id, nombre, dueno, ciudad, tipo, meta_mes, otros, actualizado)
  values (p_user, g->>'negocio', g->>'dueno', g->>'ciudad', g->>'tipo', public._num(g->'meta'),
    (p_datos - array['productos','clientes','ventas','movs','egresos','mensajes'] - 'cfg')
      || jsonb_build_object('cfg', public._resto(cfg, g)),
    ahora);

  -- productos
  insert into public.productos (user_id, orden, id, nombre, categoria, variante, unidades, minimo, precio, costo, extra)
  select p_user, x.i, public._int(o->'id'), public._txt(o->'n'), public._txt(o->'cat'), public._txt(o->'var'),
    public._num(o->'s'), public._num(o->'m'), public._num(o->'p'), public._num(o->'k'),
    public._resto(o, jsonb_build_object('id', public._int(o->'id'), 'n', public._txt(o->'n'), 'cat', public._txt(o->'cat'),
      'var', public._txt(o->'var'), 's', public._num(o->'s'), 'm', public._num(o->'m'), 'p', public._num(o->'p'), 'k', public._num(o->'k')))
  from jsonb_array_elements(case when jsonb_typeof(p_datos->'productos') = 'array' then p_datos->'productos' else '[]' end)
    with ordinality x(o, i) where jsonb_typeof(o) = 'object';

  -- clientes
  insert into public.clientes (user_id, orden, id, nombre, celular, correo, que_le_gusta, autorizo_mensajes, creado, extra)
  select p_user, x.i, public._int(o->'id'), public._txt(o->'n'), public._txt(o->'tel'), public._txt(o->'email'),
    public._txt(o->'gusta'), public._bool(o->'aut'), public._ts(o->'creado'),
    public._resto(o, jsonb_build_object('id', public._int(o->'id'), 'n', public._txt(o->'n'), 'tel', public._txt(o->'tel'),
      'email', public._txt(o->'email'), 'gusta', public._txt(o->'gusta'), 'aut', public._bool(o->'aut'), 'creado', public._ts(o->'creado')))
  from jsonb_array_elements(case when jsonb_typeof(p_datos->'clientes') = 'array' then p_datos->'clientes' else '[]' end)
    with ordinality x(o, i) where jsonb_typeof(o) = 'object';

  -- ventas
  insert into public.ventas (user_id, orden, id, fecha, cliente_id, total, costo, forma_pago, canal, factura, extra)
  select p_user, x.i, public._int(o->'id'), public._ts(o->'fecha'), public._int(o->'cli'), public._num(o->'total'),
    public._num(o->'costo'), public._txt(o->'pago'), public._txt(o->'canal'), public._txt(o->'fac'),
    public._resto(o, jsonb_build_object('id', public._int(o->'id'), 'fecha', public._ts(o->'fecha'), 'cli', public._int(o->'cli'),
      'total', public._num(o->'total'), 'costo', public._num(o->'costo'), 'pago', public._txt(o->'pago'),
      'canal', public._txt(o->'canal'), 'fac', public._txt(o->'fac'),
      'items', case when jsonb_typeof(o->'items') = 'array' then 'true'::jsonb end))
  from jsonb_array_elements(case when jsonb_typeof(p_datos->'ventas') = 'array' then p_datos->'ventas' else '[]' end)
    with ordinality x(o, i) where jsonb_typeof(o) = 'object';

  -- lo que se llevó cada venta
  insert into public.venta_productos (user_id, venta_orden, orden, venta_id, producto_id, nombre, cantidad, precio, costo, extra)
  select p_user, x.i, y.j, public._int(o->'id'), public._int(it->'pid'), public._txt(it->'n'),
    public._num(it->'q'), public._num(it->'p'), public._num(it->'k'),
    public._resto(it, jsonb_build_object('pid', public._int(it->'pid'), 'n', public._txt(it->'n'),
      'q', public._num(it->'q'), 'p', public._num(it->'p'), 'k', public._num(it->'k')))
  from jsonb_array_elements(case when jsonb_typeof(p_datos->'ventas') = 'array' then p_datos->'ventas' else '[]' end)
    with ordinality x(o, i)
  cross join lateral jsonb_array_elements(case when jsonb_typeof(o->'items') = 'array' then o->'items' else '[]' end) with ordinality y(it, j)
  where jsonb_typeof(o) = 'object' and jsonb_typeof(it) = 'object';

  -- movimientos de inventario
  insert into public.movimientos_inventario (user_id, orden, fecha, producto_id, nombre, cambio, motivo, extra)
  select p_user, x.i, public._ts(o->'fecha'), public._int(o->'pid'), public._txt(o->'n'), public._num(o->'d'), public._txt(o->'why'),
    public._resto(o, jsonb_build_object('fecha', public._ts(o->'fecha'), 'pid', public._int(o->'pid'), 'n', public._txt(o->'n'),
      'd', public._num(o->'d'), 'why', public._txt(o->'why')))
  from jsonb_array_elements(case when jsonb_typeof(p_datos->'movs') = 'array' then p_datos->'movs' else '[]' end)
    with ordinality x(o, i) where jsonb_typeof(o) = 'object';

  -- gastos
  insert into public.gastos (user_id, orden, id, fecha, categoria, descripcion, valor, forma_pago, recibo, proveedor, empleado_id, gasto_fijo, extra)
  select p_user, x.i, public._int(o->'id'), public._ts(o->'fecha'), public._txt(o->'cat'), public._txt(o->'desc'), public._num(o->'v'),
    public._txt(o->'pago'), public._txt(o->'recibo'), public._txt(o->'prov'), public._int(o->'emp'), public._txt(o->'fijo'),
    public._resto(o, jsonb_build_object('id', public._int(o->'id'), 'fecha', public._ts(o->'fecha'), 'cat', public._txt(o->'cat'),
      'desc', public._txt(o->'desc'), 'v', public._num(o->'v'), 'pago', public._txt(o->'pago'), 'recibo', public._txt(o->'recibo'),
      'prov', public._txt(o->'prov'), 'emp', public._int(o->'emp'), 'fijo', public._txt(o->'fijo')))
  from jsonb_array_elements(case when jsonb_typeof(p_datos->'egresos') = 'array' then p_datos->'egresos' else '[]' end)
    with ordinality x(o, i) where jsonb_typeof(o) = 'object';

  -- mensajes
  insert into public.mensajes (user_id, orden, id, fecha, cliente_id, extra)
  select p_user, x.i, public._int(o->'id'), public._ts(o->'fecha'), public._int(o->'cli'),
    public._resto(o, jsonb_build_object('id', public._int(o->'id'), 'fecha', public._ts(o->'fecha'), 'cli', public._int(o->'cli')))
  from jsonb_array_elements(case when jsonb_typeof(p_datos->'mensajes') = 'array' then p_datos->'mensajes' else '[]' end)
    with ordinality x(o, i) where jsonb_typeof(o) = 'object';

  return ahora;
end $$;

-- ---------- leer: junta las tablas en el formato que usa la app ----------
create or replace function public.leer_negocio(p_user text) returns jsonb
language sql stable set search_path = '' as $$
  select (n.otros - 'cfg') || jsonb_build_object(
    'cfg', jsonb_strip_nulls(jsonb_build_object('negocio', n.nombre, 'dueno', n.dueno, 'ciudad', n.ciudad, 'tipo', n.tipo, 'meta', n.meta_mes))
           || coalesce(n.otros -> 'cfg', '{}'::jsonb),
    'productos', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', id, 'n', nombre, 'cat', categoria, 'var', variante,
        's', unidades, 'm', minimo, 'p', precio, 'k', costo)) || extra order by orden)
      from public.productos where user_id = p_user), '[]'::jsonb),
    'clientes', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', id, 'n', nombre, 'tel', celular, 'email', correo,
        'gusta', que_le_gusta, 'aut', autorizo_mensajes, 'creado', public._iso(creado))) || extra order by orden)
      from public.clientes where user_id = p_user), '[]'::jsonb),
    'ventas', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', v.id, 'fecha', public._iso(v.fecha), 'cli', v.cliente_id,
        'total', v.total, 'costo', v.costo, 'pago', v.forma_pago, 'canal', v.canal, 'fac', v.factura))
        || jsonb_build_object('items', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('pid', vp.producto_id, 'n', vp.nombre,
              'q', vp.cantidad, 'p', vp.precio, 'k', vp.costo)) || vp.extra order by vp.orden)
            from public.venta_productos vp where vp.user_id = p_user and vp.venta_orden = v.orden), '[]'::jsonb))
        || v.extra order by v.orden)
      from public.ventas v where v.user_id = p_user), '[]'::jsonb),
    'movs', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('fecha', public._iso(fecha), 'pid', producto_id, 'n', nombre,
        'd', cambio, 'why', motivo)) || extra order by orden)
      from public.movimientos_inventario where user_id = p_user), '[]'::jsonb),
    'egresos', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', id, 'fecha', public._iso(fecha), 'cat', categoria,
        'desc', descripcion, 'v', valor, 'pago', forma_pago, 'recibo', recibo, 'prov', proveedor, 'emp', empleado_id, 'fijo', gasto_fijo))
        || extra order by orden)
      from public.gastos where user_id = p_user), '[]'::jsonb),
    'mensajes', coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('id', id, 'fecha', public._iso(fecha), 'cli', cliente_id))
        || extra order by orden)
      from public.mensajes where user_id = p_user), '[]'::jsonb)
  )
  from public.negocios n where n.user_id = p_user $$;

-- Solo el servidor (clave secreta) puede usar estas funciones.
revoke execute on function public.guardar_negocio(text, jsonb), public.leer_negocio(text) from public, anon, authenticated;
grant execute on function public.guardar_negocio(text, jsonb), public.leer_negocio(text) to service_role;

-- La tabla vieja (un solo paquete) ya no se usa. Estaba vacía.
do $$ begin
  if to_regclass('public.datos_negocio') is not null and not exists (select 1 from public.datos_negocio) then
    drop table public.datos_negocio;
  end if;
end $$;
