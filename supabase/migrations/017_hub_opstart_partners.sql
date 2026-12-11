-- moroww hub: de nieuwe opstart.
-- Bij een huis: hoe je binnenkomt, als keuze (kluis, slim slot, iemand ter plaatse, anders).
-- Bij een vaste partner: een e-mailadres, en wanneer moroww die partner uitnodigde.
alter table public.hub_huizen add column if not exists toegang_soort text;
alter table public.hub_huizen drop constraint if exists hub_huizen_toegang_soort_check;
alter table public.hub_huizen add constraint hub_huizen_toegang_soort_check
  check (toegang_soort is null or toegang_soort in ('kluis', 'slim-slot', 'ter-plaatse', 'anders'));

alter table public.hub_eigen_partners add column if not exists email text;
alter table public.hub_eigen_partners add column if not exists uitgenodigd_op timestamptz;
