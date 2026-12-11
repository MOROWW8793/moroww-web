import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ContactForm } from '@/components/merk/ContactForm';
import { site } from '@/lib/merk/site';

export const metadata: Metadata = {
  alternates: { canonical: 'https://hub.moroww.com/property-managers' },
  title: 'Voor beheerders',
  description: 'moroww hub voor beheerders van vakantiewoningen: één aanspreekpunt voor de partners rond je hele portefeuille, en de academy voor je team.',
};

const aanbod = [
  { titel: 'Vraag het moroww', tekst: 'Een extra schoonmaak, de ramen of een herstelling in een van je huizen? Vraag het in de hub. moroww plant de partner in, volgt op en toont het resultaat met een foto.', href: '/#hoe', voet: 'Zo werkt het' },
  { titel: 'De academy', tekst: 'Kleine sessies in een moroww-huis, voor wie de wissels doet en wie de gasten ontvangt. Over de eerste tien seconden, cijfers en reviews.', href: '/#academy', voet: 'Over de academy' },
  { titel: 'moroww advisory', tekst: 'Een concrete vraag, zoals een vergunning voor een nieuw adres of een eigen boekingssite? Dan krijg je een plan: wat, wie, wanneer en wat het kost.', href: 'https://www.moroww.com/advisory', voet: 'Naar advisory' },
];

const afspraken: [string, string][] = [
  ['Eén aanspreekpunt', 'Een vaste lijn voor jouw kantoor, voor elk huis in je portefeuille.'],
  ['Jij blijft de beheerder', 'De boeking via de collectie komt bij jou. Je eigenaars blijven jouw eigenaars.'],
  ['Je portefeuille in één keer', 'Wij zetten je huizen voor je in de hub, uit Hostaway, Guesty of een lijst.'],
  ['Eén overzicht', 'Per huis zie je wat loopt, wat wacht en wat geregeld is.'],
];

export default function PropertyManagers() {
  return (
    <>
      <section className="hp-held">
        <div className="hp-wrap hp-held-binnen">
          <div className="hp-held-tekst">
            <p className="hp-voor">Voor beheerders</p>
            <h1 className="hp-titel">Jij beheert de huizen. Wij brengen de rest samen.</h1>
            <p className="hp-lead">In de hub vraag je wat je huizen nodig hebben, en moroww regelt het met de partners die we zelf gebruiken. Plus de academy voor je team. Eén aanspreekpunt, voor je hele portefeuille.</p>
            <div className="hp-acties">
              <a href="#kennismaking" className="hp-knop">Vraag een kennismaking</a>
              <Link href="/" className="hp-knop-lijn">Zo werkt de hub</Link>
            </div>
            <p className="hp-prijsregel">Korting vanaf 5 listings</p>
          </div>
          <div className="hp-foto-held">
            <Image src="/images/over-hero.jpg" alt="Een gast komt binnen in de living van een moroww-huis" fill priority sizes="(min-width: 1000px) 50vw, 100vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="krijgt-titel">
        <div className="hp-wrap">
          <h2 id="krijgt-titel" className="hp-h2">Drie dingen, één aanspreekpunt.</h2>
          <ul className="hp-merken">
            {aanbod.map((a) => (
              <li key={a.titel}>
                <b>{a.titel}</b>
                <span>{a.tekst}</span>
                <Link href={a.href} className="hp-kaartlink">{a.voet}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="afspraken-titel">
        <div className="hp-wrap hp-twee">
          <div className="hp-waarom-beeld">
            <Image src="/images/collectie-4.jpg" alt="Interieur van een moroww-huis" fill sizes="(min-width: 1000px) 40vw, 100vw" style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <h2 id="afspraken-titel" className="hp-h2">Helder, per huis.</h2>
            <dl className="hp-lijst">
              {afspraken.map(([t, x]) => (
                <div key={t}><dt>{t}</dt><dd>{x}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="hp-sectie" id="kennismaking" aria-labelledby="kennis-titel">
        <div className="hp-wrap hp-twee">
          <div>
            <h2 id="kennis-titel" className="hp-h2">Een gesprek van een half uur.</h2>
            <p className="hp-intro">We bekijken je portefeuille en wat de hub voor jou en je team kan doen.</p>
            <div className="hp-mens">
              <Image src="/images/noam-portret.jpg" alt="Noam, oprichter van moroww" width={56} height={56} className="hp-mens-foto" />
              <p>Liever meteen bellen? <a href={`tel:${site.contact.telefoon.replace(/\s/g, '')}`}>{site.contact.telefoon}</a></p>
            </div>
          </div>
          <div className="hp-formkaart">
            <ContactForm
              merk="hub"
              soort="property-manager"
              knop="Vraag een kennismaking"
              bedankt="Bedankt. We bellen je om een moment af te spreken."
              velden={[
                { naam: 'naam', label: 'Naam', verplicht: true },
                { naam: 'bedrijf', label: 'Bedrijf', verplicht: true },
                { naam: 'email', label: 'E-mail', type: 'email', verplicht: true },
                { naam: 'telefoon', label: 'Telefoon', type: 'tel' },
                { naam: 'regio', label: 'Regio', verplicht: true },
                { naam: 'aantal_huizen', label: 'Aantal huizen in beheer', type: 'select', opties: ['1 tot 5', '6 tot 15', '16 tot 40', 'Meer dan 40'] },
                { naam: 'bericht', label: 'Waar wil je mee starten?', type: 'textarea' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
