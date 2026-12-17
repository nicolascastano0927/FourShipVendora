-- Quita el puente temporal (20261216_puente_temporal.sql) ahora que la versión nueva está publicada.
-- Los datos ya estaban copiados a las tablas nuevas por el puente, y allá son más recientes.
drop table if exists public.datos_negocio cascade;
drop function if exists public._puente_datos_negocio();
