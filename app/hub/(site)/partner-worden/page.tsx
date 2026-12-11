import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ContactForm } from '@/components/merk/ContactForm';
import { hoeWeKiezen, partnerCategorieen } from '@/lib/merk/hub';

export const metadata: Metadata = {
  alternates: { canonical: 'https://hub.moroww.com/partner-worden' },
  title: 'Partner worden',
  description: 'Een merk, een vakman of een tool die past bij moroww? Word partner van moroww hub.',
};

const soorten = [
  { titel: 'Merken', tekst: 'Gasten gebruiken je product tijdens hun verblijf, in de badkamer, de keuken of aan de voordeur. Eigenaars die je product plaatsen krijgen korting bij jou, zo kom je in meer huizen. moroww plaatst het.' },
  { titel: 'Vakmensen', tekst: 'Vraagt een eigenaar iets in jouw regio, dan krijg je de opdracht met het huis, het moment en wat er moet gebeuren. Jij doet het werk, wij houden de eigenaar op de hoogte.' },
  { titel: 'Software', tekst: 'Tools voor wie zelf verhuurt: kalender, prijzen, gastberichten. Met een voordeel voor de leden van de hub.' },
];

const stappen = [
  { titel: 'Kennismaking', tekst: 'We bekijken of je aanbod past bij het label en testen het in de huizen van de collectie.' },
  { titel: 'Voordeel voor leden', tekst: 'Een korting of een extra voor de leden van de hub.' },
  { titel: 'In de hub', tekst: 'Een partnerprofiel voor de leden, en de badge voor je eigen site.' },
  { titel: 'Aan het werk', tekst: 'Een merk komt in de huizen van de leden. Een vakman krijgt opdrachten via moroww.' },
];

export default function PartnerWorden() {
  return (
    <>
      <section className="hp-held">
        <div className="hp-wrap hp-held-binnen">
          <div className="hp-held-tekst">
            <p className="hp-voor">Partner worden</p>
            <h1 className="hp-titel">Weinig partners, bewust gekozen.</h1>
            <p className="hp-lead">Een merk, een vakman of een tool die past bij wat gasten in een moroww-huis voelen? Vertel ons wat je doet, in welke regio, en welk voordeel je leden geeft.</p>
            <div className="hp-acties">
              <Link href="/merk-aanmelden" className="hp-knop">Meld je merk aan</Link>
              <a href="#aanmelden" className="hp-knop-lijn">Vakman of software</a>
            </div>
          </div>
          <div className="hp-collage" aria-hidden title="MORO Essentials in een moroww-huis. Foto: Amelie Bauwens">
            <div className="hp-collage-groot">
              <Image src="/images/hub/moro-logo-amelie-bauwens.jpg" alt="" fill priority sizes="(min-width: 1000px) 34vw, 80vw" style={{ objectFit: 'cover', objectPosition: 'center 55%' }} />
            </div>
            <div className="hp-collage-klein">
              <Image src="/images/hub/moro-lavabo-amelie-bauwens.jpg" alt="" fill sizes="(min-width: 1000px) 20vw, 40vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="soorten-titel">
        <div className="hp-wrap">
          <h2 id="soorten-titel" className="hp-h2">Drie soorten partners.</h2>
          <p className="hp-intro">Wat je doet, bepaalt hoe je in de hub komt.</p>
          <ul className="hp-merken">
            {soorten.map((s) => (
              <li key={s.titel}><b>{s.titel}</b><span>{s.tekst}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="kiezen-titel">
        <div className="hp-wrap hp-twee">
          <div>
            <h2 id="kiezen-titel" className="hp-h2">Vier vragen, voor elke partner.</h2>
            <p className="hp-intro">We nemen er weinig op, zodat elke partner er voor de leden toe doet.</p>
          </div>
          <dl className="hp-lijst hp-lijst-compact">
            {hoeWeKiezen.map(([t, x]) => (
              <div key={t}><dt>{t}</dt><dd>{x}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="gang-titel">
        <div className="hp-wrap">
          <h2 id="gang-titel" className="hp-h2">Van kennismaking tot in de huizen.</h2>
          <ol className="hp-stappen hp-stappen-4">
            {stappen.map((s, i) => (
              <li key={s.titel}>
                <span className="hp-stapnr">{i + 1}</span>
                <h3>{s.titel}</h3>
                <p>{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hp-sectie" id="aanmelden" aria-labelledby="aanmelden-titel">
        <div className="hp-wrap hp-twee">
          <div>
            <h2 id="aanmelden-titel" className="hp-h2">Vertel ons wat je doet.</h2>
            <p className="hp-intro">Voor vakmensen en software. Een merk meldt zich beter aan via de aparte pagina: daar maak je meteen een account voor je fiche.</p>
            <p className="hp-intro"><Link href="/merk-aanmelden" className="hp-tekstlink">Meld je merk aan</Link></p>
          </div>
          <div className="hp-formkaart">
            <ContactForm
              merk="hub"
              soort="partner"
              knop="Verstuur"
              bedankt="Bedankt. We nemen snel contact met je op."
              velden={[
                { naam: 'naam', label: 'Naam', verplicht: true },
                { naam: 'bedrijf', label: 'Bedrijf', verplicht: true },
                { naam: 'email', label: 'E-mail', type: 'email', verplicht: true },
                { naam: 'categorie', label: 'Wat doe je', type: 'select', opties: [...partnerCategorieen.map((c) => c.label), 'Iets anders'] },
                { naam: 'regio', label: 'Regio' },
                { naam: 'bericht', label: 'Wat doe je, en welk voordeel geef je leden?', type: 'textarea', verplicht: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
