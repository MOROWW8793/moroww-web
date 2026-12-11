-- moroww hub: aanmelden zonder goedkeuring. Een nieuw lid koppelt meteen zijn
-- kaart in Stripe; Stripe schrijft elke maand af. Zodra de betaling rond is,
-- zet de site het profiel op 'actief'. Stopt het abonnement, dan terug naar
-- 'aangevraagd' en ziet het lid opnieuw de knop om te betalen.
alter table public.hub_profielen add column if not exists huizen integer;
alter table public.hub_profielen add column if not exists stripe_klant text;
alter table public.hub_profielen add column if not exists stripe_abonnement text;
alter table public.hub_profielen add column if not exists abonnement_status text;
create index if not exists hub_profielen_stripe_abonnement on public.hub_profielen (stripe_abonnement);
