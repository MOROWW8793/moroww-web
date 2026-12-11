# moroww hub · bouwplan

Stand: 26 november 2026. Dit document zegt wat de hub moet worden, wat er al staat
en in welke volgorde de rest gebouwd wordt. Werk het bij in dezelfde commit waarin
je een stap afwerkt.

## 1. Het model

- **Voor wie:** eigenaars die zelf beheren. Property managers gebruiken dezelfde hub met een volumetarief.
- **Probleem:** verschillende contactpersonen en communicatielijnen per huis.
- **Belofte:** alle professionals op één plek, alles eenvoudig op te volgen, en binnen de 2 uur een antwoord, ook als er niemand gevonden wordt.
- **Hoe:** de eigenaar praat alleen met moroww. Het platform stuurt de vraag naar een partner, die aanvaardt of weigert.
- **Volgorde van partners:** 1 eigen vaste partners van het lid, 2 preferred partner, 3 rest van het netwerk.
- **Verdienmodel:** 29 euro per maand per pand. Marge per opdracht bovenop, behalve bij eigen partners. Preferred partners betalen voor voorrang. Het label is gratis als het pand aan de standaard voldoet.
- **Nog open:** hoogte van de marge, prijs voor preferred, staffel voor property managers, goedkeuringstermijn, opzegtermijn, betaalwijze.

## 2. Wat er staat (app/hub, migraties 004 tot 007)

Aanmelden en goedkeuren, huizen per lid, vraag indienen per soort dienst, opvolgen met
tijdlijn, foto en score, regie onder /hub/beheer, partnerfiches, merken, academy en ledenbrief.

## 3. Stap 1 · opdrachten naar partners (geschreven op 26 nov, nog niet getest op een draaiende site)

- `supabase/migrations/008_hub_opdrachten.sql`: partners krijgen `email`, `kanaal` (mail of login), `postcode` en `preferred`. Nieuwe tabel `hub_opdrachten` met een token per opdracht.
- `lib/hub/opdrachten.ts`: versturen, lezen op token, aanvaarden en weigeren.
- `lib/hub/mail.ts`: `mailOpdracht`.
- `app/hub/(platform)/opdracht/[token]`: pagina voor de partner, zonder login. Adres en toegang verschijnen pas na het aanvaarden.
- `components/hub/OpdrachtBlok.tsx` en `lib/hub/opdracht-acties.ts`: in het dossier van een vraag stuur je de opdracht naar een partner, met een antwoordtermijn, en zie je wie antwoordde en hoeveel er rest van de 2 uur.
- `/hub/beheer`: bij een partner toevoegen vul je e-mail, kanaal en voorrang in.

**Om het aan te zetten:** migratie 008 uitvoeren in de SQL-editor van Supabase, nakijken dat `RESEND_API_KEY` gezet is, lokaal `next build` draaien, dan deployen.

**Wat stap 1 nog niet doet:** doorschuiven gebeurt met de hand (jij kiest de volgende partner). Een verlopen termijn wordt pas gezien wanneer iemand de opdracht of het dossier opent.

**Getest op 27 nov op de preview:** opdracht versturen, aanvaarden via de link, vraag op ingepland. Werkt.

## 3b. Stap 2, eerste deel · partners bewerken en een login geven (geschreven op 27 nov, typecontrole groen, nog niet getest op een draaiende site)

- `app/hub/(platform)/beheer/partners/[id]`: elke partner volledig bewerken, ook e-mail, postcode en voorrang. Knop "geef een login en stuur de uitnodiging": maakt het account, het profiel, koppelt de fiche en mailt de partner.
- `lib/hub/mail.ts`: `mailUitnodiging`.
- `/hub/beheer`: knop "bewerk" bij elke partner.
- `/hub/partner`: een partner met login ziet zijn opdrachten, met de link om te antwoorden.

Nog te doen in stap 2: leden en huizen bewerken, en "bekijk als".

## 4. Volgende stappen, in volgorde

2. **Beheer en rollen.** Partner uitnodigen met een login vanuit het beheer. Partners, leden en huizen bewerken (nu kan je alleen toevoegen en de status zetten). "Bekijk als": de beheerder opent de hub als een gekozen lid of partner, alleen-lezen, via de service role en met een duidelijke balk bovenaan.
3. **Portaal voor partners met login.** Hun opdrachten in /hub/partner, aanvaarden, een update of foto toevoegen.
4. **Eigen partners per lid.** Per dienst een vaste partner, die de opdracht eerst krijgt en zonder marge werkt.
5. **Automatisch doorschuiven.** Een cron die verlopen opdrachten sluit en de volgende partner aanschrijft in de volgorde eigen, preferred, netwerk, op afstand tot de postcode van het huis. Na 2 uur zonder partner krijgt de eigenaar automatisch bericht.
6. **Ledenzone in de nieuwe stijl.** Overzicht als tabel met detail, zoals in het ontwerp "moroww hub - platform".
7. **Abonnement en facturen.** 29 euro per pand, marge per opdracht op de factuur.
8. **Voor property managers.** Huizen in bulk, meerdere gebruikers per lid, verslag voor de eigenaar.

Stappen 4, 5 en 7 wachten op poort 1 van de roadmap (eind februari 2027): betalen de leden, komen de vragen binnen, halen we de 2 uur.

## 5. Eerste partners

| Partner | Hoe de opdracht binnenkomt |
|---|---|
| Opruimingen CB | login |
| Amelie Bauwens | login |
| Immo Beguin | mail |
| Certilogies | mail |

De twee met mail kunnen erin zodra migratie 008 gedraaid is. De twee met login wachten op stap 2 (uitnodigen vanuit het beheer), of melden zich zelf aan via /hub/partner-worden.

## 6. Aandachtspunten

- **moroww-os niet verwijderen.** `lib/screenings.ts` in deze repo leest de Supabase van moroww-os. In moroww-os draaien ook de afrekeningen, de Guesty-sync, de sloten en de prospectmails. Eerst nagaan wat na de overdracht van het beheer nog nodig is, dan pas uitzetten.
- **Leden kunnen de kolommen `telefoon` en `email` van live partners lezen** via de policy "leden zien live partners". De site toont ze niet, maar de API geeft ze wel. Oplossen met kolomrechten of een view voor stap 3.
- **`@supabase/ssr` ontbreekt in de lokale node_modules**, en `tsc` geeft fouten die los staan van de hub (Set-iteratie, `components/PartnerToestemming.tsx`). `npm install` en een build lokaal nakijken voor de deploy.

## Stap 2 · beheer, rollen en vormgeving (27 nov)

Gebouwd, nog te testen op preview:

- **Leden bewerken**: `/hub/beheer/leden/[id]`. Naam, soort, toegang, huis, bedrijf, telefoon. Het e-mailadres is de login en blijft staan.
- **Huizen van een lid beheren**: op dezelfde pagina. Toevoegen, aanpassen, verwijderen, via de service role.
- **Bekijk als**: `/hub/beheer/leden/[id]/bekijk`. Toont wat het lid of de partner ziet, alleen lezen, met een zwarte band bovenaan. Geen echte overname van de sessie: er gebeurt niets in naam van de ander.
- **Platformstijl**: `components/hub/platform.css`, geladen in de layout van `(platform)`. Geldt alleen onder `.plat-app` (na inloggen). Panelen per sectie, velden met kader, tabellen, statuskleuren (`s-ok`, `s-let`, `s-fout`).

Geen nieuwe SQL nodig.

## Aanmeldproces naar de schermen in Miro (27 nov)

Gebouwd, nog te testen:

- **Scherm 2 en 3**: `/hub/aanmelden` in twee stappen (account, over jou) met de stappenbalk. Eén formulier, één keer versturen. Aantal huizen en streek komen in het bericht bij de aanvraag.
- **Scherm 4**: wachten op goedkeuring, na aanmelden en bij elke login zolang de aanvraag loopt.
- **Scherm 5**: de mail met toegang (`mailLid`), getekend door Noam.
- **Scherm 6**: "opstarten" bovenaan het overzicht, tot huizen en vaste partners rond zijn.
- **Scherm 8**: `/hub/leden/mijn-partners`, één vaste partner per soort werk. Vraagt migratie 010. In het dossier ziet de regie de vaste partner van het lid.

Nog niet gebouwd:

- **Scherm 1** (publieke pagina met prijs): wacht op de keuze om 29 euro publiek te tonen.
- **Scherm 9** (abonnement): wacht op marge, opzegtermijn en betaalwijze.
- De vaste partner krijgt nog geen bericht en geen opdracht via de hub: hij staat alleen als naam en telefoon in het dossier.

## Partners met logo en foto (27 nov)

- Migratie 011: kolommen `logo` en `foto` op `hub_partners`. Eerst de SQL, dan de code.
- Uploaden in het beheer, op de bewerkpagina van een partner. Bestanden in de privé-opslag `hub-fotos` onder `partners/<id>/`.
- `components/hub/PartnerKaart.tsx`: de kaart voor "netwerk" en "merken" in de ledenzone.
- Nog niet: een partner met login kan zijn eigen logo niet zelf opladen. De publieke pagina's tonen geen logo's.

## Huizen in bulk (6 dec)

Gebouwd, typecontrole groen, nog te testen op preview:

- `lib/hub/huizen-import.ts`: leest een lijst die uit Google Sheets of Excel geplakt is, of een export uit Hostaway of Guesty. Tab, puntkomma of komma. Kolomnamen in het Nederlands of het Engels. Een volledig adres in één cel wordt opgesplitst in adres, postcode en gemeente.
- `components/hub/HuizenImport.tsx`: plakken, voorvertoning met "nieuw" of "aanvullen" per huis, overgeslagen regels met de reden, en een knop om het sjabloon te downloaden.
- `/hub/beheer/leden/[id]`: "zet een lijst met huizen in één keer in de hub". Een huis met dezelfde naam wordt aangevuld en niet dubbel gezet. Alleen ingevulde velden overschrijven.

Geen nieuwe SQL nodig. Leden kunnen dit zelf nog niet: alleen de beheerder.

## Ledenzone als tabel (11 dec, stap 6)

Gebouwd, typecontrole groen, opmaak nagekeken in de browser met nepdata, nog te testen op preview:

- `components/hub/VragenOverzicht.tsx`: het overzicht van de eigenaar in twee tabellen.
  - **Per huis**: binnen, ingepland, geregeld en de eerstvolgende deadline, rood als die voorbij is. Huizen met een open vraag staan bovenaan. Vanaf 11 huizen zie je eerst alleen de huizen met een vraag, met een link om ze allemaal te tonen. Een klik op een huis filtert de vragen.
  - **Vragen**: huis, soort en vraag, klaar tegen, wie, status. Filter op loopt nu, geregeld of alles. Een klik op een rij opent het detail eronder (tijdlijn, foto, score), met de bestaande `VraagKaart`.
  - Alles loopt via de url (`?huis`, `?toon`, `?vraag`, `?huizen`), zonder JavaScript aan de kant van de browser.
  - Een vraag zonder `huis_id` (oud, of genoteerd door moroww) wordt op naam aan een huis gekoppeld; lukt dat niet, dan krijgt ze een eigen rij.
- `/hub/leden`: de kaarten "loopt nu" en "geregeld" zijn vervangen door dat overzicht. Het formulier "vraag het moroww" staat eronder, met een knop "nieuwe vraag" bovenaan bij de cijfers. Na het versturen land je bij de vragen, met de bevestiging bovenaan. De ledenzone leest nu tot 500 vragen in plaats van 60.
- `components/hub/platform.css`: blok "ledenzone: overzicht als tabel".

Geen nieuwe SQL nodig. "Bekijk als" in het beheer gebruikt deze pagina niet en blijft ongewijzigd.

## Platform op hub.moroww.com (11 dec)

Gebouwd, typecontrole groen, routering getest met nagebootste verzoeken. Werkt pas als het domein in Vercel en de DNS staat.

- **Wat waar staat:** het platform (inloggen, aanmelden, ledenzone, partner, beheer, opdrachten) op `hub.moroww.com` met korte paden: `/leden`, `/beheer`, `/partner`, `/opdracht/<token>`. De publieke pagina's blijven op `moroww.com/hub` (hub, lid worden, partners, partner worden, academy, market, property managers).
- **`middleware.ts`:** op een host die met `hub.` begint, wordt `/leden` intern `/hub/leden`. `/` gaat naar `/leden`. Alles wat niet bij het platform hoort, gaat naar www.moroww.com. Op moroww.com sturen oude adressen (`/hub/leden`, `/hub/opdracht/...`) met een 308 door naar hub.moroww.com, dus links in al verstuurde mails blijven werken.
- **`lib/hub/adres.ts`:** `HUB_URL` (standaard https://hub.moroww.com, of `NEXT_PUBLIC_HUB_URL`), `SITE_URL` en `hubLink()`.
- **Links in de code:** alle platformlinks zonder `/hub`. De knoppen "lid worden", "log in" en "meld je merk aan" op de publieke pagina's gaan naar hub.moroww.com. De mails linken naar hub.moroww.com. Uitloggen stuurt terug naar moroww.com/hub.
- **Blijft `/hub/...`:** `revalidatePath()`, want dat is de route in de code, niet het adres in de browser.
- **Cookie "opstarten overslaan":** pad `/` in plaats van `/hub`.
- **Lokaal testen:** `http://hub.localhost:3000/leden`. Op een Vercel-preview werkt het platform nog op de oude `/hub/...`-paden, maar de interne links verwijzen naar de korte paden. Test daarom op hub.localhost of na de livegang.
- **Sessies:** wie op www.moroww.com was ingelogd in de hub, logt één keer opnieuw in op hub.moroww.com.

**Om het aan te zetten:** hub.moroww.com toevoegen aan het project in Vercel, de CNAME bij Combell, en in Supabase (Authentication, URL Configuration) `https://hub.moroww.com/**` toevoegen aan de Redirect URLs.

## Publieke hub op hub.moroww.com, en de productpagina in techlook (11 dec)

- **Productpagina:** `app/hub/(product)/page.tsx` met `components/hub/product.css`. Eigen donkere kop en voet, geen layout uit `(site)`. Secties: bovenaan met het productvenster (voorbeeld), `#hoe`, wat je kan vragen, waarom, merken en software, `#academy`, `#lid-worden` met de prijs, doorverwijzingen. De prijs staat één keer bovenaan in het bestand.
- **Blijven:** `/partner-worden` en `/property-managers`, nog in de lichte stijl, met het nieuwe menu (`app/hub/(site)/layout.tsx`).
- **Geschrapt:** lid worden, partners, academy en market. De pagina's zijn weg en sturen door naar `/` (lid worden naar `/#lid-worden`). Ook `VoorWie.tsx` en de ongebruikte gegevens in `lib/merk/hub.ts` zijn weg.
- **Adressen:** `hub.moroww.com/` toont de productpagina en `/inloggen` het inloggen. moroww.com/hub en alle oude subpagina's sturen met een 308 door naar hub.moroww.com. Links vanaf moroww.com, de gedeelde voettekst, next.config en de sitemap zijn aangepast.
- **Nog te doen:** `/partner-worden` en `/property-managers` in de donkere stijl. Een sitemap en robots voor hub.moroww.com.

## Hoofdletters (11 dec)

In de hub begint elke titel, knop, menu-item, label, tabelkop, status en begroeting met een hoofdletter, zoals in een gewone zin. Midden in een zin niet, na een vraagteken wel ("Al lid? Log in"). moroww en moroww hub blijven altijd klein. Ook de statussen in `lib/hub/vragen.ts` en `lib/hub/opdrachten.ts`, de soorten werk en de knoppen in de mails volgen dit.

## De hele hub in de donkere branding (11 dec)

- **Publiek** (`app/hub/(site)`): de layout levert de donkere kop en voet (`components/hub/HubSchil.tsx`) en `product.css`. De productpagina staat nu in `(site)/page.tsx`. "Voor beheerders" en "Partner worden" zijn herbouwd met dezelfde bouwstenen. Het contactformulier krijgt binnen `.hp` donkere velden en de verloopknop.
- **Toegang** (buiten de app): de layout zet `.plat-donker` op de schil. Aanmelden, merk aanmelden, wachtwoord vergeten, aanvraag binnen en een opdracht via de link krijgen zo de gloed, het raster, glazen kaarten en de verloopknop. Het inloggen houdt zijn eigen opbouw.
- **App** (ledenzone, beheer, partnerportaal): blok "de app in de donkere branding" onderaan `platform.css`. Het zet de variabelen om en herstelt de vaste witte en inktkleuren uit `merk.css` en `zwitsers.css`. Het logo in de zijbalk is de lichte versie.
- **Nog na te kijken op een draaiende site:** de app, want die was niet te bekijken zonder ingelogde sessie op hub.moroww.com.
