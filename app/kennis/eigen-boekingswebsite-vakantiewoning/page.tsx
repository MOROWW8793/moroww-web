import Link from 'next/link'
import { kennisMetadata } from '@/lib/kennis/meta'
import { ArticleLayout } from '@/components/kennis/ArticleLayout'
import { Cta, VerderLezen } from '@/components/kennis/Cta'
import { Faq } from '@/components/kennis/Faq'
import { H2Section } from '@/components/kennis/H2Section'
import { Actualiteitsblok } from '@/components/kennis/Actualiteitsblok'
import { ArticleJsonLd } from '@/components/kennis/JsonLd'

const URL = 'https://www.moroww.com/kennis/eigen-boekingswebsite-vakantiewoning'
const GEPUBLICEERD = '2026-12-15'

export const metadata = kennisMetadata({
  titel: 'Een eigen boekingswebsite voor je vakantiewoning · wat je wint tegenover de platformen',
  beschrijving:
    'Wat Airbnb en Booking.com inhouden, wat een betaling op je eigen site kost, of je er goedkoper mag zijn en wat je zelf moet regelen.',
  pad: '/kennis/eigen-boekingswebsite-vakantiewoning',
  gepubliceerd: GEPUBLICEERD,
})

export default function EigenBoekingswebsitePage() {
  return (
    <>
      <ArticleJsonLd
        titel="Een eigen boekingswebsite: wat je wint tegenover de platformen"
        beschrijving="Vergelijking van de kosten van Airbnb en Booking.com met rechtstreekse boekingen op een eigen website, met de Europese regels over prijsvrijheid."
        url={URL}
        datumGepubliceerd={GEPUBLICEERD}
        datumGewijzigd={GEPUBLICEERD}
      />

      <ArticleLayout
        eyebrow="kiezen hoe je verhuurt"
        terug={{ href: '/kennis', label: 'kennisbank' }}
        titel="Een eigen boekingswebsite: wat je wint tegenover de platformen"
        korteAntwoord="Een boeking via Airbnb kost de meeste verhuurders 15,5 procent, een boeking via Booking.com meestal rond 15 procent. Op je eigen website betaal je alleen de betaalkosten: 1,5 procent plus 25 cent bij een Europese kaart. Daar staat tegenover dat je de gasten zelf moet vinden. Een eigen site vervangt de platformen niet, ze vangt de gast op die je al kent."
      >
        <H2Section titel="Wat de platformen inhouden" />
        <table>
          <thead>
            <tr>
              <th>Platform</th>
              <th>Wat je betaalt</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Airbnb</td>
              <td>
                Eén servicevergoeding van 15,5 procent voor de meeste hosts,
                berekend op de nachtprijs en op de kosten die je zelf
                aanrekent, zoals schoonmaak.
              </td>
            </tr>
            <tr>
              <td>Booking.com</td>
              <td>
                De commissie uit je contract. Marktbronnen noemen
                gemiddeld rond 15 procent, met een spreiding van 10 tot 25.
                Programma&apos;s voor meer zichtbaarheid komen erbovenop.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Voor dat geld krijg je bereik. De platformen brengen gasten die
          jou anders nooit gevonden hadden, en dat blijft hun waarde.
        </p>

        <H2Section titel="Wat een boeking op je eigen site kost" />
        <p>
          Op je eigen website betaal je de betaalverwerker. Bij Stripe is
          dat voor een Belgische onderneming 1,5 procent plus 0,25 euro voor
          een gewone kaart uit de Europese Economische Ruimte. Een Britse
          kaart kost 2,5 procent, een kaart van buiten Europa 3,15 procent.
        </p>
        <table>
          <thead>
            <tr>
              <th>Boeking van 1.000 euro</th>
              <th>Ingehouden</th>
              <th>Wat overblijft</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Via Airbnb, 15,5 procent</td>
              <td>155 euro</td>
              <td>845 euro</td>
            </tr>
            <tr>
              <td>Op je eigen site, Europese kaart</td>
              <td>15,25 euro</td>
              <td>984,75 euro</td>
            </tr>
          </tbody>
        </table>
        <p>
          Dat verschil is geen winst zolang je de andere kosten niet telt:
          de software die je kalender en je betalingen draagt, het onderhoud
          van de site, en wat je uitgeeft om gevonden te worden. Een site
          zonder bezoekers kost alleen geld.
        </p>

        <H2Section titel="Je mag op je eigen site goedkoper zijn" />
        <p>
          Lang legden boekingsplatformen vast dat je op je eigen website
          geen lagere prijs mocht tonen. Dat is voorbij. Booking.com valt
          sinds 14 november 2024 onder de Europese Digital Markets Act en
          schrapte zijn pariteitsclausules in de Europese Economische Ruimte
          al in juli 2024.
        </p>
        <p>
          Volgens de Europese Commissie mag je je prijzen en voorwaarden
          vrij bepalen, op het platform en erbuiten. Booking.com mag je
          prijzen elders niet meer laten meetellen in zijn standaardrangschikking,
          en ook niet in de toegang tot programma&apos;s als Genius en
          Preferred.
        </p>
        <p>
          Het servicepercentage dat je op een platform afdraagt, kan je dus
          delen met de gast die rechtstreeks boekt. Dat is het sterkste
          argument dat een eigen site heeft.
        </p>

        <Cta
          kind="advisory"
          intro="Wil je weten of een eigen site voor jouw huis loont?"
        />

        <H2Section titel="Wat je zelf moet regelen" />
        <ul>
          <li>
            <strong>Eén kalender.</strong> Je site en je platformen moeten
            dezelfde beschikbaarheid tonen, anders krijg je dubbele
            boekingen.
          </li>
          <li>
            <strong>Betaling en waarborg.</strong> Het platform int niet
            meer voor jou. Jij beslist wanneer de gast betaalt en hoe je een
            waarborg regelt.
          </li>
          <li>
            <strong>Voorwaarden.</strong> Annulering, huisregels en wat er
            gebeurt bij schade staan in jouw boekingsvoorwaarden, niet in
            die van een platform.
          </li>
          <li>
            <strong>Prijzen inclusief btw.</strong> Sinds 1 maart 2026 is
            dat 12 procent op belaste verhuur.
          </li>
          <li>
            <strong>Je registratienummer.</strong> Sinds 20 mei 2026 moeten
            platformen het nummer van je logies opvragen onder de Europese
            verordening over kortetermijnverhuur. Zet het ook op je eigen
            site.
          </li>
          <li>
            <strong>Je gasten registreren.</strong> Die plicht ligt bij jou,
            waar de boeking ook vandaan komt.
          </li>
          <li>
            <strong>Privacy.</strong> Je verwerkt zelf namen, adressen en
            betaalgegevens. Dat vraagt een privacyverklaring en een veilige
            bewaring.
          </li>
        </ul>

        <H2Section titel="Voor wie het loont" />
        <p>
          <strong>Wel</strong> als gasten terugkomen, als je huis een naam
          heeft waarop gezocht wordt, als je meerdere huizen verhuurt, of
          als je via je eigen kanalen al mensen bereikt.
        </p>
        <p>
          <strong>Nog niet</strong> als je net begint en niemand je huis
          kent. Bouw dan eerst boekingen en beoordelingen op via de
          platformen, en geef elke gast een reden om de volgende keer
          rechtstreeks te boeken.
        </p>
        <p>
          moroww bouwt zulke websites voor eigenaars. Hoe dat gaat, lees je
          bij <Link href="/advisory/website">je eigen boekingswebsite</Link>.
        </p>

        <Faq
          items={[
            {
              vraag: 'Mag ik een gast van Airbnb vragen om de volgende keer rechtstreeks te boeken?',
              antwoord:
                'Lees daarvoor de voorwaarden van het platform waarop je staat. Wat altijd kan: je huis een eigen naam en een eigen website geven, zodat een tevreden gast je zelf terugvindt.',
            },
            {
              vraag: 'Zak ik in de zoekresultaten van Booking.com als ik op mijn site goedkoper ben?',
              antwoord:
                'Volgens de Europese Commissie mag Booking.com je prijzen op andere kanalen niet meer gebruiken in zijn standaardrangschikking. De scans van externe prijzen die het platform nog toont, zijn alleen informatief.',
            },
            {
              vraag: 'Heb ik een channel manager nodig?',
              antwoord:
                'Zodra je op meer dan één plek boekbaar bent, heb je iets nodig dat je kalenders gelijk houdt. Of dat een channel manager is of een eenvoudige koppeling, hangt af van het aantal huizen en kanalen.',
            },
            {
              vraag: 'Kan ik de platformen helemaal schrappen?',
              antwoord:
                'Zelden. De meeste eigenaars houden ze voor de nieuwe gasten en gebruiken de eigen site voor wie terugkomt of doorverwezen wordt.',
            },
          ]}
        />

        <Cta kind="gesprek" />

        <VerderLezen
          items={[
            {
              href: '/kennis/beheerder-vakantiewoning-kosten',
              title: 'Wat een beheerder doet en kost',
              eyebrow: 'kiezen hoe je verhuurt',
            },
            {
              href: '/kennis/wat-kost-een-nacht-vakantiewoning',
              title: 'Wat kost één nacht je echt?',
              eyebrow: 'opbrengst en rendement',
            },
            {
              href: '/kennis/smart-lock-zelf-inchecken-vakantiewoning',
              title: 'Smart locks en zelf inchecken',
              eyebrow: 'het huis draaiende houden',
            },
          ]}
        />

        <H2Section titel="Bronnen" />
        <ul>
          <li>
            <a href="https://www.airbnb.com/help/article/1857" target="_blank" rel="noopener noreferrer">
              Airbnb, servicekosten
            </a>
          </li>
          <li>
            <a href="https://www.guesty.com/blog/how-much-does-booking-com-charge-hosts/" target="_blank" rel="noopener noreferrer">
              Guesty, de commissie van Booking.com
            </a>
          </li>
          <li>
            <a href="https://stripe.com/nl-be/payments/pricing" target="_blank" rel="noopener noreferrer">
              Stripe, tarieven voor België
            </a>
          </li>
          <li>
            <a href="https://digital-markets-act.ec.europa.eu/factsheet-how-dma-ensures-businesses-using-bookingcom-are-free-set-their-prices-and-bookingcom-2026-09-28_en" target="_blank" rel="noopener noreferrer">
              Europese Commissie, factsheet over Booking.com en de Digital Markets Act, 28 september 2026
            </a>
          </li>
          <li>
            <a href="https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=OJ%3AL_202401028" target="_blank" rel="noopener noreferrer">
              Verordening (EU) 2024/1028 over kortetermijnverhuur
            </a>
          </li>
        </ul>

        <Actualiteitsblok nagekekenOp="15 december 2026" />
      </ArticleLayout>
    </>
  )
}
