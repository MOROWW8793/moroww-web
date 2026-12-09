-- Boekingen van labelhuizen die gasten via moroww boeken en betalen (dec 2026).
-- Enkel de server leest en schrijft, met de service-role-key. Geen policies:
-- met RLS aan en zonder policy kan de anon- of ingelogde rol er niets mee.

create table if not exists public.label_boekingen (
  id              uuid primary key default gen_random_uuid(),
  aangemaakt_op   timestamptz not null default now(),
  woning_id       text not null,
  listing_id      bigint not null,
  aankomst        date not null,
  vertrek         date not null,
  gasten          int  not null check (gasten > 0),
  voornaam        text not null,
  achternaam      text not null,
  email           text not null,
  telefoon        text not null,
  bedrag          numeric(10,2) not null,
  taal            text not null default 'nl' check (taal in ('nl','en')),
  status          text not null default 'open'
                    check (status in ('open','betaald','bevestigd','geannuleerd','terugbetaald','fout')),
  stripe_sessie   text unique,
  stripe_betaling text,
  hostaway_id     bigint,
  fout            text,
  geannuleerd_op  timestamptz,
  voorwaarden_versie text,
  gezelschap      text check (gezelschap in ('koppels','gezinnen','samen')),
  reden           text,
  akkoord_op      timestamptz,
  gast_id         uuid references auth.users(id) on delete set null,
  check (vertrek > aankomst)
);

create index if not exists label_boekingen_woning_idx on public.label_boekingen (woning_id, aankomst);
create index if not exists label_boekingen_email_idx on public.label_boekingen (lower(email));

alter table public.label_boekingen enable row level security;
revoke all on public.label_boekingen from anon, authenticated;
