-- Drie extra soorten vragen in de hub: verkoop van de woning, btw en operationele zaken.
alter table public.hub_vragen drop constraint if exists hub_vragen_soort_check;
alter table public.hub_vragen add constraint hub_vragen_soort_check
  check (soort in ('schoonmaak', 'ramen', 'herstelling', 'linnen', 'koelkast', 'tuin', 'verkoop', 'btw', 'operationeel', 'andere'));
