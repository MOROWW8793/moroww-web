import { kennisMetadata } from '@/lib/kennis/meta'
import { ArticleLayout } from '@/components/kennis/ArticleLayout'
import { Cta, VerderLezen } from '@/components/kennis/Cta'
import { Faq } from '@/components/kennis/Faq'
import { H2Section } from '@/components/kennis/H2Section'
import { Actualiteitsblok } from '@/components/kennis/Actualiteitsblok'
import { ArticleJsonLd } from '@/components/kennis/JsonLd'

const URL = 'https://www.moroww.com/kennis/btw-vakantieverhuur-12-procent'
const GEPUBLICEERD = '2026-12-15'

export const metadata = kennisMetadata({
  titel: 'Btw op vakantieverhuur · 12 procent sinds 1 maart 2026',
  beschrijving:
    'Wanneer de verhuur van je vakantiewoning btw-plichtig is, wat onder het tarief van 12 procent valt, hoe de overgangsregeling liep en wat je terugkrijgt.',
  pad: '/kennis/btw-vakantieverhuur-12-procent',
  gepubliceerd: GEPUBLICEERD,
})

export default function BtwVakantieverhuurPage() {
  return (
    <>
      <ArticleJsonLd
        titel="Btw op vakantieverhuur: 12 procent sinds 1 maart 2026"
        beschrijving="Wanneer vakantieverhuur in België btw-plichtig is, welke diensten onder 12 procent vallen en hoe de overgangsregeling van 2026 werkte."
        url={URL}
        datumGepubliceerd={GEPUBLICEERD}
        datumGewijzigd={GEPUBLICEERD}
      />

      <ArticleLayout
        eyebrow="opbrengst en rendement"
        terug={{ href: '/kennis', label: 'kennisbank' }}
        titel="Btw op vakantieverhuur: 12 procent sinds 1 maart 2026"
        korteAntwoord="Sinds 1 maart 2026 betaal je 12 procent btw op belaste vakantieverhuur, tegenover 6 procent daarvoor. Je verhuur is belast zodra je korter dan drie maanden verhuurt en minstens één van drie diensten levert: fysiek onthaal, huishoudlinnen of dagelijks ontbijt. Een omzetdrempel bestaat niet. Wie geen van die diensten levert, blijft vrijgesteld."
      >
        <H2Section titel="Wat er veranderde" />
        <p>
          Het koninklijk besluit van 14 februari 2026, verschenen in het
          Belgisch Staatsblad op 23 februari, bracht het tarief voor het
          verschaffen van gemeubeld logies van 6 naar 12 procent. Het geldt
          voor alle btw die opeisbaar wordt vanaf 1 maart 2026.
        </p>
        <p>
          Alleen het tarief wijzigde. Wie vóór maart vrijgesteld was, is dat
          nog. Wie belast was, betaalt het dubbele. De fiscus lichtte de
          toepassing toe in circulaire 2026/C/58 van 29 april 2026.
        </p>

        <H2Section titel="Wanneer je verhuur belast is" />
        <p>
          De gewone verhuur van een woning is vrijgesteld van btw. Dat
          verandert zodra je gewoonlijk korter dan drie maanden verhuurt en
          daarbij minstens één van deze diensten levert.
        </p>
        <table>
          <thead>
            <tr>
              <th>Dienst</th>
              <th>Wat ermee bedoeld wordt</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fysiek onthaal</td>
              <td>
                Iemand is een groot deel van de dag ter plaatse om gasten te
                ontvangen en bij te staan. Alleen de sleutel overhandigen en
                verder telefonisch bereikbaar zijn, telt niet.
              </td>
            </tr>
            <tr>
              <td>Huishoudlinnen</td>
              <td>
                Bed- of badlinnen. Eén set bij het begin van het verblijf
                volstaat. Duurt het verblijf langer dan een week, dan vervang
                je het minstens wekelijks. De bedden opmaken hoeft niet.
              </td>
            </tr>
            <tr>
              <td>Dagelijks ontbijt</td>
              <td>Ook als een brasserie in de buurt het voor jou verzorgt.</td>
            </tr>
          </tbody>
        </table>
        <p>
          Eén dienst volstaat. In de praktijk is dat bijna altijd het linnen:
          een huis dat opgemaakte bedden en handdoeken aanbiedt, is belast,
          ook zonder ontbijt en zonder onthaal.
        </p>
        <p>
          Het maakt geen verschil of je de dienst zelf levert of uitbesteedt.
          Bied je ze aan als betalende optie, dan is de voorwaarde vervuld
          zodra de gast ze afneemt.
        </p>

        <H2Section titel="Er is geen drempel" />
        <p>
          Sinds 1 januari 2022 kan je voor gemeubeld logies geen beroep meer
          doen op de vrijstellingsregeling voor kleine ondernemingen, de
          regeling tot 25.000 euro omzet. Je bent btw-plichtig vanaf de
          eerste belaste verhuring, ook met een paar weken per jaar.
        </p>

        <H2Section titel="Wat onder 12 procent valt" />
        <table>
          <thead>
            <tr>
              <th>Wat je aanrekent</th>
              <th>Tarief</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>De overnachting, met of zonder ontbijt</td>
              <td>12 procent</td>
            </tr>
            <tr>
              <td>Parking, wifi, was- en strijkdienst, zwembad of sauna bij het verblijf</td>
              <td>12 procent, ze volgen het logies</td>
            </tr>
            <tr>
              <td>Dranken uit een minibar</td>
              <td>21 procent</td>
            </tr>
            <tr>
              <td>Verblijfsbelasting waarvoor jij de schuldenaar bent en die je doorrekent</td>
              <td>12 procent, ze hoort bij de prijs</td>
            </tr>
            <tr>
              <td>Verblijfsbelasting waarvoor de gast de schuldenaar is en die je exact doorrekent</td>
              <td>Geen btw</td>
            </tr>
          </tbody>
        </table>
        <p>
          Over de eindschoonmaak die je apart aanrekent, zegt de circulaire
          niets uitdrukkelijk. Leg die vraag voor aan je boekhouder voor je
          ze op je factuur zet.
        </p>

        <Cta
          kind="advisory"
          intro="Of je belast bent, hangt af van wat je precies aanbiedt en hoe je het aanrekent."
        />

        <H2Section titel="De overgangsregeling is voorbij" />
        <p>
          Voor reservaties die uiterlijk op 28 februari 2026 gemaakt waren,
          bleef 6 procent gelden als de btw uiterlijk op 30 juni 2026
          opeisbaar werd. Bij een boeking via een platform telde het moment
          waarop jij de betaling ontving.
        </p>
        <p>
          Sinds 1 juli 2026 valt elke betaling onder 12 procent, ook voor een
          verblijf dat lang geleden geboekt werd. Paste je de regeling toe,
          bewaar dan de boekingsbevestigingen en de betaalbewijzen. Zij tonen
          aan wanneer er geboekt en betaald is.
        </p>

        <H2Section titel="Wat je terugkrijgt" />
        <p>
          Wie btw aanrekent, mag de btw op zijn kosten aftrekken. Verbouwing,
          inrichting, meubilair, linnen, onderhoud en beheer dragen meestal
          21 procent. Wie nog investeert in het huis, haalt daar vaak meer
          uit dan de 12 procent die hij afdraagt.
        </p>
        <p>
          Bepaal je btw-positie daarom vóór de eerste factuur van je aannemer
          binnenkomt.
        </p>

        <H2Section titel="Wat je nu nakijkt" />
        <ul>
          <li>Staan je prijzen overal inclusief btw, ook op je eigen website?</li>
          <li>Rekent je boekingssysteem met 12 procent op het logies?</li>
          <li>Heb je je prijs aangepast, of draag je de verhoging zelf?</li>
          <li>Weet je welke btw je dit jaar kan aftrekken?</li>
        </ul>

        <Faq
          items={[
            {
              vraag: 'Ik verhuur als particulier. Geldt dit ook voor mij?',
              antwoord:
                'Ja. De regel kijkt naar wat je aanbiedt, niet naar wie je bent. Lever je een van de drie diensten bij een verblijf korter dan drie maanden, dan ben je btw-plichtig, ook zonder vennootschap.',
            },
            {
              vraag: 'Mijn gasten checken zelf in met een code. Ben ik dan vrijgesteld?',
              antwoord:
                'Alleen als je ook geen linnen en geen ontbijt aanbiedt. Zonder onthaal vervalt één van de drie diensten, maar opgemaakte bedden of handdoeken volstaan om belast te zijn.',
            },
            {
              vraag: 'Gasten kunnen bij mij linnen bijboeken. Wat dan?',
              antwoord:
                'Een verblijf waarbij de gast het linnen afneemt, is belast. Een verblijf waarbij de gast eigen linnen meebrengt en je geen andere dienst levert, is dat niet.',
            },
            {
              vraag: 'Moet ik de verhoging doorrekenen aan de gast?',
              antwoord:
                'Dat kies je zelf. Hou je je prijs gelijk, dan daalt wat je overhoudt. Verhoog je hem, dan betaalt de gast meer. Toon in elk geval een prijs inclusief btw.',
            },
            {
              vraag: 'Geldt 12 procent ook in Wallonië en Brussel?',
              antwoord:
                'Ja. Btw is federaal, het tarief is in heel België hetzelfde.',
            },
          ]}
        />

        <Cta kind="gesprek" />

        <VerderLezen
          items={[
            {
              href: '/kennis/wat-kost-een-nacht-vakantiewoning',
              title: 'Wat kost één nacht je echt?',
              eyebrow: 'opbrengst en rendement',
            },
            {
              href: '/kennis/belasting-huurinkomsten-vakantiewoning',
              title: 'Belasting op je huurinkomsten',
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
          <li>Koninklijk besluit van 14 februari 2026, Belgisch Staatsblad van 23 februari 2026</li>
          <li>FOD Financiën, circulaire 2026/C/58 van 29 april 2026 en de FAQ van 17 februari 2026</li>
          <li>FOD Financiën, circulaire 2022/C/119 over het verstrekken van gemeubeld logies</li>
          <li>Wet van 27 december 2021, uitsluiting van de vrijstellingsregeling voor kleine ondernemingen</li>
          <li>
            <a href="https://www.kbc.be/private-banking/nl/nieuws/vastgoed/nieuwe-btw-regels-verhuur-vakantiewoning.html" target="_blank" rel="noopener noreferrer">
              KBC Private Banking, btw-regels voor de verhuur van een vakantiewoning
            </a>
          </li>
        </ul>

        <Actualiteitsblok nagekekenOp="15 december 2026" bron="circulaire 2026/C/58, FOD Financiën" />
      </ArticleLayout>
    </>
  )
}
