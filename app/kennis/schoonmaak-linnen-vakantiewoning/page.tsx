import Link from 'next/link'
import { kennisMetadata } from '@/lib/kennis/meta'
import { ArticleLayout } from '@/components/kennis/ArticleLayout'
import { Cta, VerderLezen } from '@/components/kennis/Cta'
import { Faq } from '@/components/kennis/Faq'
import { H2Section } from '@/components/kennis/H2Section'
import { Actualiteitsblok } from '@/components/kennis/Actualiteitsblok'
import { ArticleJsonLd } from '@/components/kennis/JsonLd'

const URL = 'https://www.moroww.com/kennis/schoonmaak-linnen-vakantiewoning'
const GEPUBLICEERD = '2026-12-15'

export const metadata = kennisMetadata({
  titel: 'Schoonmaak en linnen in je vakantiewoning · wat het kost en hoe je het regelt',
  beschrijving:
    'Wie de wissel tussen twee gasten doet, hoe je de kost per wissel berekent, waarom dienstencheques niet mogen en wat linnen met je btw doet.',
  pad: '/kennis/schoonmaak-linnen-vakantiewoning',
  gepubliceerd: GEPUBLICEERD,
})

export default function SchoonmaakLinnenPage() {
  return (
    <>
      <ArticleJsonLd
        titel="Schoonmaak en linnen tussen twee gasten"
        beschrijving="Hoe je schoonmaak en linnen in een vakantiewoning organiseert en berekent, met de regels rond dienstencheques en btw."
        url={URL}
        datumGepubliceerd={GEPUBLICEERD}
        datumGewijzigd={GEPUBLICEERD}
      />

      <ArticleLayout
        eyebrow="het huis draaiende houden"
        terug={{ href: '/kennis', label: 'kennisbank' }}
        titel="Schoonmaak en linnen tussen twee gasten"
        korteAntwoord="Schoonmaak en linnen zijn de grootste terugkerende kost per verblijf, en het eerste waar een gast op let. Reken per wissel: uren, was, verbruik en vervanging. Dienstencheques mag je er niet voor gebruiken, want ze dienen alleen voor je eigen huishouden. En wie linnen aanbiedt, maakt zijn verhuur btw-plichtig."
      >
        <H2Section titel="Wat een wissel is" />
        <p>
          Tussen het vertrek van de ene gast en de aankomst van de volgende
          gebeuren vier dingen, meestal in een paar uur.
        </p>
        <ul>
          <li>Het huis wordt schoongemaakt, van badkamer tot terras.</li>
          <li>Het linnen wordt afgehaald en vervangen.</li>
          <li>Wat op is, wordt aangevuld: zeep, papier, koffie, vuilniszakken.</li>
          <li>Iemand kijkt na of alles werkt en of er niets stuk of weg is.</li>
        </ul>
        <p>
          Het vierde punt wordt het vaakst overgeslagen. Wie schoonmaakt, is
          de enige die het huis tussen twee gasten ziet. Spreek af dat een
          kapotte lamp of een vlek in de zetel dezelfde dag gemeld wordt.
        </p>

        <H2Section titel="Wie het doet" />
        <table>
          <thead>
            <tr>
              <th>Wie</th>
              <th>Werkt als</th>
              <th>Let op</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Jij zelf</td>
              <td>Je vlakbij woont en weinig wissels hebt</td>
              <td>Elke wissel ligt vast op een dag en een uur die de gast bepaalt</td>
            </tr>
            <tr>
              <td>Een zelfstandige of een schoonmaakbedrijf</td>
              <td>Je vaste wisseldagen hebt</td>
              <td>Vraag een factuur en spreek af wie inspringt bij ziekte</td>
            </tr>
            <tr>
              <td>Een linnendienst erbij</td>
              <td>Je geen was wil doen of geen plaats hebt om te drogen</td>
              <td>Levering en ophaling moeten passen in je wisseluren</td>
            </tr>
          </tbody>
        </table>

        <h3>Dienstencheques mogen niet</h3>
        <p>
          Dienstencheques zijn er voor huishoudhulp in de privésfeer. De
          Vlaamse overheid sluit huishoudelijke taken uit die gebeuren in het
          kader van een beroepsactiviteit van de klant. De schoonmaak van een
          huis voor betalende gasten is geen huishouden van jezelf. Een
          dienstenchequebedrijf dat de regels niet naleeft, riskeert een
          sanctie.
        </p>

        <H2Section titel="Zo bereken je de kost per wissel" />
        <p>
          Bedragen noemen we hier niet. De prijs hangt af van het huis, de
          streek en vooral van hoeveel je afneemt: wie meer wissels of meer
          linnen bestelt, betaalt minder per stuk. De posten zijn overal
          dezelfde.
        </p>
        <table>
          <thead>
            <tr>
              <th>Post</th>
              <th>Hoe je rekent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Schoonmaak</td>
              <td>Uren per wissel maal het uurtarief, verplaatsing inbegrepen</td>
            </tr>
            <tr>
              <td>Linnen</td>
              <td>De was per set, of de huurprijs per set als je huurt</td>
            </tr>
            <tr>
              <td>Verbruik</td>
              <td>Wat je per verblijf aanvult, gedeeld door het aantal verblijven</td>
            </tr>
            <tr>
              <td>Vervanging</td>
              <td>Wat je per jaar aan linnen en klein materiaal vervangt, gedeeld door het aantal wissels</td>
            </tr>
          </tbody>
        </table>
        <p>
          Leg die som naast wat je de gast als schoonmaakkost aanrekent. Bij
          grote huizen met meerdere badkamers dekt het forfait de wissel vaak
          niet, en het verschil gaat van je marge.
        </p>
        <p>
          Hou er ook rekening mee dat een platform zijn servicekosten
          berekent op het hele boekingsbedrag, de schoonmaakkost inbegrepen.
          Bij Airbnb is dat voor de meeste hosts 15,5 procent.
        </p>

        <Cta kind="hub" />

        <H2Section titel="Linnen: kopen of huren" />
        <p>
          <strong>Kopen</strong> geeft je de keuze van de kwaliteit. Je doet
          de was zelf of laat ze doen, en
          je vervangt wat verslijt of verdwijnt. Reken op drie stellen per
          bed: één op het bed, één in de was en één in reserve.
        </p>
        <p>
          <strong>Huren</strong> haalt de was en de voorraad uit je handen.
          Je betaalt per set en per levering. Het werkt goed bij veel wissels
          en vaste dagen, minder goed bij een huis dat onregelmatig geboekt
          wordt.
        </p>
        <p>
          Welke weg je ook kiest: wit linnen laat zich het makkelijkst
          vervangen en bijkopen, en een gast ziet meteen dat het proper is.
        </p>

        <H2Section titel="Linnen maakt je verhuur btw-plichtig" />
        <p>
          Huishoudlinnen ter beschikking stellen is één van de drie diensten
          die van een vrijgestelde verhuur een belaste maken. Eén set bij
          aankomst volstaat. Sinds 1 maart 2026 is het tarief 12 procent.
        </p>
        <p>
          Bied je linnen aan als betalende optie, dan is het verblijf belast
          zodra de gast het afneemt. Een was- en strijkdienst die je bij het
          verblijf aanrekent, volgt hetzelfde tarief. Het volledige verhaal
          staat in{' '}
          <Link href="/kennis/btw-vakantieverhuur-12-procent">btw op vakantieverhuur</Link>.
        </p>

        <H2Section titel="Zo hou je het niveau vast" />
        <ul>
          <li>Eén lijst per huis, kamer per kamer, die elke wissel wordt afgevinkt.</li>
          <li>Een foto van elke kamer na de wissel. Zo weet je hoe de gast het huis aantrof.</li>
          <li>Een vaste plek voor reservelinnen en voorraad, achter slot.</li>
          <li>Een grote beurt buiten het seizoen: ramen, matrassen, ovens, afvoeren.</li>
        </ul>

        <Faq
          items={[
            {
              vraag: 'Mag ik de gast zelf laten schoonmaken?',
              antwoord:
                'Je mag vragen dat de gast het huis bezemschoon achterlaat. De volgende gast verwacht een huis dat grondig gepoetst is, en dat blijft jouw werk.',
            },
            {
              vraag: 'Mijn poetshulp met dienstencheques wil het erbij nemen. Kan dat?',
              antwoord:
                'Niet met dienstencheques. Die dienen alleen voor je eigen huishouden. Voor de vakantiewoning werk je met een zelfstandige of een bedrijf dat een factuur maakt.',
            },
            {
              vraag: 'Hoeveel tijd moet er tussen vertrek en aankomst zitten?',
              antwoord:
                'Genoeg om de wissel zonder haast te doen en een herstelling op te vangen. Hoe groter het huis, hoe meer uren. Laat je schoonmaker dat inschatten, niet je kalender.',
            },
            {
              vraag: 'Is de btw op schoonmaak en linnen aftrekbaar?',
              antwoord:
                'Als je verhuur belast is, mag je de btw op je kosten aftrekken. Vraag daarom altijd een factuur op naam van wie verhuurt.',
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
              href: '/kennis/btw-vakantieverhuur-12-procent',
              title: 'Btw op vakantieverhuur',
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
            <a href="https://www.vlaanderen.be/consumentenzaken/vlaamse-dienstencheques/een-dienstencheque-onderneming-opstarten-en-beheren/vlaamse-dienstencheques-welke-taken-mogen-de-werknemers-uitvoeren" target="_blank" rel="noopener noreferrer">
              Vlaanderen.be, welke taken mogen met dienstencheques
            </a>
          </li>
          <li>
            <a href="https://www.airbnb.com/help/article/1857" target="_blank" rel="noopener noreferrer">
              Airbnb, servicekosten
            </a>
          </li>
          <li>FOD Financiën, circulaire 2026/C/58 van 29 april 2026</li>
          <li>
            <a href="https://www.kbc.be/private-banking/nl/nieuws/vastgoed/nieuwe-btw-regels-verhuur-vakantiewoning.html" target="_blank" rel="noopener noreferrer">
              KBC Private Banking, btw-regels voor de verhuur van een vakantiewoning
            </a>
          </li>
        </ul>

        <Actualiteitsblok nagekekenOp="15 december 2026" />
      </ArticleLayout>
    </>
  )
}
