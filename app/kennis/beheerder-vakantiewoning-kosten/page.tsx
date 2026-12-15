import Link from 'next/link'
import { kennisMetadata } from '@/lib/kennis/meta'
import { ArticleLayout } from '@/components/kennis/ArticleLayout'
import { Cta, VerderLezen } from '@/components/kennis/Cta'
import { Faq } from '@/components/kennis/Faq'
import { H2Section } from '@/components/kennis/H2Section'
import { Actualiteitsblok } from '@/components/kennis/Actualiteitsblok'
import { ArticleJsonLd } from '@/components/kennis/JsonLd'

const URL = 'https://www.moroww.com/kennis/beheerder-vakantiewoning-kosten'
const GEPUBLICEERD = '2026-12-15'

export const metadata = kennisMetadata({
  titel: 'Beheerder voor je vakantiewoning · wat hij doet, wat het kost en hoe je kiest',
  beschrijving:
    'Wat een beheerder van je overneemt, waarop zijn commissie berekend wordt, wat er apart bijkomt en welke vragen je stelt voor je tekent.',
  pad: '/kennis/beheerder-vakantiewoning-kosten',
  gepubliceerd: GEPUBLICEERD,
})

export default function BeheerderPage() {
  return (
    <>
      <ArticleJsonLd
        titel="Wat een beheerder van een vakantiewoning doet en kost"
        beschrijving="Taken, kostenmodellen en keuzecriteria voor het beheer van een vakantiewoning in België, met de vragen die je stelt voor je een overeenkomst tekent."
        url={URL}
        datumGepubliceerd={GEPUBLICEERD}
        datumGewijzigd={GEPUBLICEERD}
      />

      <ArticleLayout
        eyebrow="kiezen hoe je verhuurt"
        terug={{ href: '/kennis', label: 'kennisbank' }}
        titel="Wat een beheerder doet en kost, en hoe je er een kiest"
        korteAntwoord="Een beheerder neemt de verhuur van je over: advertenties, prijzen, gasten, schoonmaak en onderhoud. Daarvoor betaal je meestal een percentage van je huuromzet. Marktbronnen noemen 15 tot 30 procent. Dat cijfer zegt weinig zolang je niet weet waarop het berekend wordt en wat er apart bijkomt. Vraag beide schriftelijk voor je tekent."
      >
        <H2Section titel="Wat een beheerder doet" />
        <ul>
          <li>Je huis op de platformen zetten en de advertenties bijhouden.</li>
          <li>De prijzen bepalen en aanpassen aan seizoen en vraag.</li>
          <li>Vragen van gasten beantwoorden, voor, tijdens en na het verblijf.</li>
          <li>De wissel regelen: schoonmaak, linnen, aanvullen, nakijken.</li>
          <li>Herstellingen opvolgen en een vakman sturen als er iets stuk is.</li>
          <li>Afrekenen met jou en tonen wat er geboekt en uitgegeven is.</li>
        </ul>
        <p>
          Niet elke beheerder doet alles. Sommige doen alleen de advertenties
          en de gasten en laten de schoonmaak bij jou. Vraag een lijst van
          wat erin zit en wat niet.
        </p>

        <H2Section titel="Wat het kost" />
        <p>Er bestaan drie manieren om een beheerder te betalen.</p>
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Hoe het werkt</th>
              <th>Past bij</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Commissie</td>
              <td>Een percentage van je huuromzet, volgens marktbronnen 15 tot 30 procent</td>
              <td>De meeste huizen. De beheerder verdient mee als het huis goed draait</td>
            </tr>
            <tr>
              <td>Bedrag per boeking</td>
              <td>Een vast bedrag telkens er geboekt wordt</td>
              <td>Lange verblijven met weinig wissels</td>
            </tr>
            <tr>
              <td>Vast bedrag per maand</td>
              <td>Hetzelfde bedrag, hoeveel er ook geboekt wordt</td>
              <td>Een huis met een voorspelbare bezetting</td>
            </tr>
          </tbody>
        </table>

        <h3>Waarop wordt de commissie berekend?</h3>
        <p>
          Twee beheerders met hetzelfde percentage kunnen je een ander
          bedrag kosten. Het hangt af van de grondslag.
        </p>
        <table>
          <thead>
            <tr>
              <th>Boeking van 1.000 euro via Airbnb</th>
              <th>Commissie van 20 procent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Berekend op wat de gast betaalt</td>
              <td>200 euro</td>
            </tr>
            <tr>
              <td>Berekend op wat overblijft na de 15,5 procent van het platform</td>
              <td>169 euro</td>
            </tr>
          </tbody>
        </table>
        <p>
          Vraag ook of de schoonmaakkost die de gast betaalt in de grondslag
          zit, en of het percentage inclusief of exclusief btw is.
        </p>

        <h3>Wat er meestal apart bijkomt</h3>
        <ul>
          <li>Schoonmaak en linnen per wissel.</li>
          <li>Herstellingen en vervangingen, met of zonder toeslag.</li>
          <li>De opstart: foto&apos;s, advertenties, sleutels of een slim slot.</li>
          <li>Verbruiksgoederen zoals zeep, papier en koffie.</li>
        </ul>

        <H2Section titel="Vragen die je stelt voor je tekent" />
        <ul>
          <li>
            <strong>Wie ontvangt het geld van de gast?</strong> En op welke
            rekening staat het tot het aan jou wordt doorgestort?
          </li>
          <li>
            <strong>Onder welk statuut werk je?</strong> Bemiddelen bij
            verhuur en vastgoed beheren voor rekening van derden zijn in
            België activiteiten van de vastgoedmakelaar, een gereglementeerd
            beroep. Een erkende makelaar heeft een derdenrekening, een
            beroepsaansprakelijkheidsverzekering en een borgstelling. Vraag
            hoe je beheerder dat geregeld heeft.
          </li>
          <li>
            <strong>Wie is de uitbater?</strong> Op wiens naam staan de
            aanmelding bij Toerisme Vlaanderen, de verblijfsbelasting, de
            btw en de registratie van de gasten?
          </li>
          <li>
            <strong>Wie beslist over de prijs?</strong> Mag je een
            minimumprijs opleggen?
          </li>
          <li>
            <strong>Hoeveel mag ik het huis zelf gebruiken?</strong> En
            hoelang vooraf moet ik dat melden?
          </li>
          <li>
            <strong>Tot welk bedrag herstel je zonder mij te bellen?</strong>
          </li>
          <li>
            <strong>Van wie zijn de advertenties en de beoordelingen?</strong>
            {' '}Als ze op de account van de beheerder staan, begin je na een
            opzeg opnieuw van nul.
          </li>
          <li>
            <strong>Hoe zeg ik op?</strong> Met welke termijn, en wat gebeurt
            er met de boekingen die al vastliggen?
          </li>
          <li>
            <strong>Wat zie ik?</strong> Een maandelijkse afrekening per
            boeking is het minimum.
          </li>
        </ul>

        <H2Section titel="Zelf doen of uit handen geven" />
        <p>
          <strong>Zelf doen</strong> loont als je vlakbij woont, tijd hebt
          en het graag doet. Je houdt de commissie, en je kent je gasten.
          Wat je niet zelf kan of wil, besteed je los uit: een wissel, een
          herstelling, een slot.
        </p>
        <p>
          <strong>Uit handen geven</strong> loont als je ver woont, meerdere
          huizen hebt, of als je tijd meer waard is dan de commissie. Een
          beheerder kan een deel van zijn kost terugverdienen met betere
          prijzen en een hogere bezetting. Vraag hem dat aan te tonen met
          cijfers van vergelijkbare huizen.
        </p>
        <p>
          moroww biedt beide wegen aan. Wie zelf verhuurt, vindt vakmensen
          in <a href="https://hub.moroww.com" target="_blank" rel="noopener noreferrer">moroww hub</a>.
          Wie alles wil afgeven, kiest voor{' '}
          <Link href="/beheer">volledig beheer</Link>: moroww, samen met
          zijn gecertificeerde partner.
        </p>

        <Cta kind="eigenaars" />

        <Faq
          items={[
            {
              vraag: 'Is 20 procent veel?',
              antwoord:
                'Dat hangt af van wat erin zit en waarop het berekend wordt. Twintig procent met schoonmaak en onderhoud inbegrepen is iets anders dan twintig procent waar alles nog bijkomt. Vergelijk het bedrag dat je per jaar overhoudt, niet het percentage.',
            },
            {
              vraag: 'Blijf ik zelf aansprakelijk als een beheerder verhuurt?',
              antwoord:
                'Dat hangt af van wie de uitbater is. De uitbater staat in voor de aanmelding, de voorwaarden van het logiesdecreet en de belastingen. Leg in de overeenkomst vast wie dat is, en laat je verzekeraar bevestigen dat je polis bij die regeling past.',
            },
            {
              vraag: 'Kan ik van beheerder veranderen midden in het seizoen?',
              antwoord:
                'Dat hangt af van je opzegtermijn en van wat er afgesproken is over lopende boekingen. Lees dat na voor je tekent, niet wanneer je weg wil.',
            },
            {
              vraag: 'Is de commissie van een beheerder aftrekbaar?',
              antwoord:
                'Als je verhuur btw-plichtig is, mag je de btw op de factuur van de beheerder aftrekken. Hoe de kost meetelt in je inkomstenbelasting, hangt af van hoe je huurinkomsten belast worden. Vraag het je boekhouder.',
            },
          ]}
        />

        <Cta kind="gesprek" />

        <VerderLezen
          items={[
            {
              href: '/kennis/eigen-boekingswebsite-vakantiewoning',
              title: 'Een eigen boekingswebsite',
              eyebrow: 'kiezen hoe je verhuurt',
            },
            {
              href: '/kennis/wat-kost-een-nacht-vakantiewoning',
              title: 'Wat kost één nacht je echt?',
              eyebrow: 'opbrengst en rendement',
            },
            {
              href: '/kennis/schoonmaak-linnen-vakantiewoning',
              title: 'Schoonmaak en linnen',
              eyebrow: 'het huis draaiende houden',
            },
          ]}
        />

        <H2Section titel="Bronnen" />
        <ul>
          <li>
            <a href="https://www.hostfully.com/nl/blog/een-beknopte-gids-voor-beheerkosten-van-korte-termijnverhuur/" target="_blank" rel="noopener noreferrer">
              Hostfully, beheerkosten van kortetermijnverhuur, met cijfers uit een AirDNA-rapport van 2025
            </a>
          </li>
          <li>
            <a href="https://www.biv.be/de-vastgoedmakelaar/over-de-vastgoedmakelaar" target="_blank" rel="noopener noreferrer">
              Beroepsinstituut van Vastgoedmakelaars, over de vastgoedmakelaar
            </a>
          </li>
          <li>
            <a href="https://www.airbnb.com/help/article/1857" target="_blank" rel="noopener noreferrer">
              Airbnb, servicekosten
            </a>
          </li>
        </ul>

        <Actualiteitsblok nagekekenOp="15 december 2026" />
      </ArticleLayout>
    </>
  )
}
