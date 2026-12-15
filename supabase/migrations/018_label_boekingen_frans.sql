-- Boekingen van labelhuizen kunnen ook in het Frans gemaakt worden (dec 2026).
alter table label_boekingen drop constraint if exists label_boekingen_taal_check;
alter table label_boekingen add constraint label_boekingen_taal_check check (taal in ('nl','en','fr'));
