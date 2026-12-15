import Link from 'next/link'
import { kennisMetadata } from '@/lib/kennis/meta'
import { ArticleLayout } from '@/components/kennis/ArticleLayout'
import { Cta, VerderLezen } from '@/components/kennis/Cta'
import { Faq } from '@/components/kennis/Faq'
import { H2Section } from '@/components/kennis/H2Section'
import { Actualiteitsblok } from '@/components/kennis/Actualiteitsblok'
import { ArticleJsonLd } from '@/components/kennis/JsonLd'

const URL = 'https://www.moroww.com/kennis/smart-lock-zelf-inchecken-vakantiewoning'
const GEPUBLICEERD = '2026-12-15'

export const metadata = kennisMetadata({
  titel: 'Smart lock en zelf inchecken in je vakantiewoning · wat mag en wat werkt',
  beschrijving:
    'Zelf inchecken met een code of slim slot: de registratie van je gasten blijft verplicht, camera\'s hebben eigen regels en je hebt een plan nodig als de techniek uitvalt.',
  pad: '/kennis/smart-lock-zelf-inchecken-vakantiewoning',
  gepubliceerd: GEPUBLICEERD,
})

export default function SmartLockPage() {
  return (
    <>
      <ArticleJsonLd
        titel="Smart locks en zelf inchecken: wat mag en wat werkt"
        beschrijving="De Belgische regels rond gastenregistratie, camera's en btw bij zelf inchecken in een vakantiewoning, met praktische afspraken voor een slim slot."
        url={URL}
        datumGepubliceerd={GEPUBLICEERD}
        datumGewijzigd={GEPUBLICEERD}
      />

      <ArticleLayout
        eyebrow="het huis draaiende houden"
        terug={{ href: '/kennis', label: 'kennisbank' }}
        titel="Smart locks en zelf inchecken: wat mag en wat werkt"
        korteAntwoord="Een code of een slim slot in plaats van een sleuteloverdracht: een Belgische regel die dat verbiedt, vonden we niet. Wat blijft, is de plicht om elke gast op de dag van aankomst te registreren en zijn gegevens na te kijken aan de hand van zijn identiteitsdocument. Een camera binnen is op Airbnb verboden, een camera buiten moet je aangeven. Zorg dat een gast ook binnen raakt als de techniek uitvalt."
      >
        <H2Section titel="Wat verandert en wat niet" />
        <p>
          Met een slim slot hoeft er niemand meer klaar te staan bij
          aankomst. De gast krijgt een code, komt wanneer het hem past en
          sluit zelf af bij vertrek. Voor jou vallen de wachttijden en de
          verloren sleutels weg.
        </p>
        <p>
          Je verplichtingen als uitbater vallen niet weg. Je moet nog altijd
          weten wie er in je huis slaapt, en je bent nog altijd bereikbaar
          als er iets misgaat.
        </p>

        <H2Section titel="Je gasten registreren blijft verplicht" />
        <p>
          De wet van 1 maart 2007 verplicht de logiesverstrekker om elke
          reiziger te registreren op de dag van aankomst. Een reiziger is
          elke meerderjarige, en elke minderjarige ouder dan vijftien die
          zonder begeleiding reist. De wet richt zich tot de professionele
          uitbater van een toeristische verblijfsaccommodatie. De
          toeristische diensten maken dat onderscheid niet en vragen de
          registratie van elke uitbater.
        </p>
        <table>
          <tbody>
            <tr>
              <th>Wat je noteert</th>
              <td>
                Je ondernemingsnummer, een doorlopend volgnummer, de datum
                van aankomst, naam en voornaam, geboorteplaats en
                geboortedatum, nationaliteit en het nummer van het
                identiteitsdocument
              </td>
            </tr>
            <tr>
              <th>Wanneer</th>
              <td>Op de dag van aankomst. De vertrekdatum vul je aan binnen 24 uur na vertrek</td>
            </tr>
            <tr>
              <th>Hoe</th>
              <td>Op papier of elektronisch, in chronologische volgorde. Een elektronisch systeem mag geen onzichtbare wijzigingen toelaten</td>
            </tr>
            <tr>
              <th>Hoelang</th>
              <td>Zeven jaar na het vertrek. Daarna vernietig je de gegevens</td>
            </tr>
            <tr>
              <th>Voor wie</th>
              <td>De politie mag de gegevens inkijken of opvragen</td>
            </tr>
          </tbody>
        </table>
        <p>
          De gast is verplicht zijn identiteitsdocument voor te leggen, en
          jij kijkt de gegevens na aan de hand van dat document. Wie dat
          niet doet, is strafbaar.
        </p>

        <h3>Hoe doe je dat als er niemand aan de deur staat?</h3>
        <p>
          De wet dateert van voor het slimme slot en zegt niet hoe de
          controle verloopt zonder onthaal. De meeste uitbaters vragen de
          gegevens vooraf op met een formulier en geven de toegangscode pas
          vrij als het ingevuld is. Of dat in jouw gemeente volstaat, vraag
          je best na bij de lokale politie. Zij is het die komt controleren.
        </p>
        <p>
          Noteer alleen wat de wet vraagt. Wie logies verstrekt, mag een
          identiteitskaart vragen, maar er niet zomaar een kopie van nemen.
        </p>

        <Cta
          kind="advisory"
          intro="Wil je je aankomst zonder onthaal regelen en toch in orde zijn?"
        />

        <H2Section titel="Het slot zelf" />
        <ul>
          <li>
            <strong>Eén code per verblijf.</strong> Ze werkt vanaf het
            aankomstuur en vervalt bij vertrek. Geef nooit een vaste code
            die elke gast kent.
          </li>
          <li>
            <strong>Een eigen code voor wie werkt.</strong> Zo zie je wanneer
            de schoonmaak binnen was en wanneer ze klaar was.
          </li>
          <li>
            <strong>Een weg naar binnen zonder stroom.</strong> Batterijen
            raken leeg en wifi valt uit. Hou een gewone sleutel in een
            sleutelkluis of bij iemand in de buurt.
          </li>
          <li>
            <strong>De gemeenschappelijke deur.</strong> In een
            appartementsgebouw is de voordeur van iedereen. Lees het
            reglement van mede-eigendom voor je daar iets aan verandert.
          </li>
          <li>
            <strong>Duidelijke instructies vooraf.</strong> Adres, ingang,
            code en wat te doen als het niet lukt, in één bericht op de dag
            van aankomst.
          </li>
        </ul>

        <H2Section titel="Camera's en sensoren" />
        <p>
          Wie niemand ter plaatse heeft, wil toch weten wat er gebeurt.
          Daar zijn grenzen aan.
        </p>
        <table>
          <tbody>
            <tr>
              <th>Camera binnen</th>
              <td>
                Op Airbnb verboden sinds 30 april 2024, ook als ze
                uitgeschakeld is. Een verborgen camera is in België altijd
                verboden
              </td>
            </tr>
            <tr>
              <th>Camera buiten</th>
              <td>
                Aangeven via aangiftecamera.be, uiterlijk de dag voor je ze
                in gebruik neemt, en elk jaar bevestigen. Een pictogram
                hangt aan de ingang. Op Airbnb vermeld je elke camera en
                haar plaats in je advertentie
              </td>
            </tr>
            <tr>
              <th>Geluidsmeter</th>
              <td>
                Op Airbnb toegelaten als hij alleen het geluidsniveau meet
                en niets opneemt, niet in slaapkamers of badkamers, en als
                je vermeldt dat hij er is
              </td>
            </tr>
          </tbody>
        </table>

        <H2Section titel="Wat zelf inchecken met je btw doet" />
        <p>
          Fysiek onthaal is één van de drie diensten die je verhuur
          btw-plichtig maken. Wie met een code werkt, levert die dienst
          niet. Dat maakt je alleen vrijgesteld als je ook geen linnen en
          geen ontbijt aanbiedt. Meer in{' '}
          <Link href="/kennis/btw-vakantieverhuur-12-procent">btw op vakantieverhuur</Link>.
        </p>

        <Cta
          kind="hub"
          intro="Een slot laten plaatsen of een batterij laten vervangen?"
        />

        <Faq
          items={[
            {
              vraag: 'Mag ik een foto van de identiteitskaart vragen?',
              antwoord:
                'Je mag de kaart vragen om de gegevens na te kijken. Bewaar alleen de gegevens die de wet opsomt, geen kopie van de kaart zelf.',
            },
            {
              vraag: 'Moet ik ook kinderen registreren?',
              antwoord:
                'Je registreert elke meerderjarige en elke minderjarige ouder dan vijftien die zonder begeleiding reist. Van kinderen die met hun ouders meereizen, noteer je alleen de naam bij de ouder.',
            },
            {
              vraag: 'Is een sleutelkluis even goed als een slim slot?',
              antwoord:
                'Ze is goedkoper en werkt zonder stroom. Het nadeel is dat de code dezelfde blijft tot je ze ter plaatse wijzigt, en dat je niet ziet wie wanneer binnenkwam.',
            },
            {
              vraag: 'Mijn deurbel heeft een camera. Valt die onder de regels?',
              antwoord:
                'Ja. Een deurbel die de ingang filmt, is een camera buiten. Je geeft ze aan, hangt het pictogram op en vermeldt ze in je advertentie.',
            },
          ]}
        />

        <Cta kind="gesprek" />

        <VerderLezen
          items={[
            {
              href: '/kennis/logiesdecreet-vakantiewoning-vlaanderen',
              title: 'Het Vlaams Logiesdecreet',
              eyebrow: 'regels en vergunningen',
            },
            {
              href: '/kennis/schoonmaak-linnen-vakantiewoning',
              title: 'Schoonmaak en linnen',
              eyebrow: 'het huis draaiende houden',
            },
            {
              href: '/kennis/verzekering-vakantiewoning',
              title: 'Verzekering voor een vakantiewoning',
              eyebrow: 'regels en vergunningen',
            },
          ]}
        />

        <H2Section titel="Bronnen" />
        <ul>
          <li>Wet van 1 maart 2007 houdende diverse bepalingen (III), artikelen 141 tot 146, en het koninklijk besluit van 27 april 2007</li>
          <li>Visit Limburg, wegwijsdocument voor starters van een verblijfsaccommodatie</li>
          <li>
            <a href="https://www.airbnb.com/help/article/3061" target="_blank" rel="noopener noreferrer">
              Airbnb, regels over camera&apos;s en opnameapparaten
            </a>
          </li>
          <li>
            <a href="https://www.aangiftecamera.be" target="_blank" rel="noopener noreferrer">
              aangiftecamera.be, aangifte van bewakingscamera&apos;s
            </a>
          </li>
          <li>
            <a href="https://www.vrt.be/vrtnws/nl/2024/01/22/ben-je-verplicht-je-id-kaart-af-te-geven-in-hotels-winkels-en-o/" target="_blank" rel="noopener noreferrer">
              VRT NWS met de FOD Binnenlandse Zaken, je identiteitskaart tonen en kopiëren
            </a>
          </li>
        </ul>

        <Actualiteitsblok nagekekenOp="15 december 2026" />
      </ArticleLayout>
    </>
  )
}
