-- Gastenaccount (dec 2026): bewaarde huizen per gast. Inloggen loopt via
-- Supabase Auth met een link per mail. Een gast leest en wijzigt enkel zijn
-- eigen rijen. Uitvoeren na 012.

create table if not exists public.gast_favorieten (
  gast_id       uuid not null references auth.users(id) on delete cascade,
  woning_id     text not null,
  aangemaakt_op timestamptz not null default now(),
  primary key (gast_id, woning_id)
);

alter table public.gast_favorieten enable row level security;

drop policy if exists "eigen favorieten lezen" on public.gast_favorieten;
create policy "eigen favorieten lezen" on public.gast_favorieten
  for select to authenticated using (gast_id = auth.uid());

drop policy if exists "eigen favorieten toevoegen" on public.gast_favorieten;
create policy "eigen favorieten toevoegen" on public.gast_favorieten
  for insert to authenticated with check (gast_id = auth.uid());

drop policy if exists "eigen favorieten verwijderen" on public.gast_favorieten;
create policy "eigen favorieten verwijderen" on public.gast_favorieten
  for delete to authenticated using (gast_id = auth.uid());

grant select, insert, delete on public.gast_favorieten to authenticated;
