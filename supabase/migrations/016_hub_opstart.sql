-- moroww hub: een nieuw lid doorloopt eerst de opstart (huizen en vaste partners)
-- voor het de hub zelf ziet. Het tijdstip waarop de opstart rond is, staat op het profiel.
alter table public.hub_profielen add column if not exists opstart_klaar timestamptz;

-- Bestaande leden die al een huis in de hub hebben, hoeven de opstart niet opnieuw te doen.
update public.hub_profielen p
set opstart_klaar = now()
where p.opstart_klaar is null
  and p.status = 'actief'
  and exists (select 1 from public.hub_huizen h where h.profiel_id = p.id);
