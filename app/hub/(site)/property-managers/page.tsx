import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ContactForm } from '@/components/merk/ContactForm';
import { ZHeld, ZSectie, ZSectieTwee, ZRaster, ZTijdlijn } from '@/components/merk/Zwitsers';
import { site } from '@/lib/merk/site';

export const metadata: Metadata = {
  alternates: { canonical: 'https://hub.moroww.com/property-managers' },
  title: 'Voor beheerders',
  description:
    'moroww hub voor beheerders van vakantiewoningen: de partners van moroww voor je hele portefeuille en de academy voor je team.',
};

const aanbod = [
  {
    titel: 'Vraag het moroww',
    tekst: 'Een extra schoonmaak, de ramen of een herstelling in een van je huizen? Vraag het in de hub. moroww plant de partner in, volgt op en toont het resultaat met een foto.',
    href: '/#hoe',
    voet: 'Zo werkt het',
  },
  {
    titel: 'De academy',
    tekst: 'Kleine sessies in een moroww-huis, voor wie de wissels doet en wie de gasten ontvangt. Over de eerste tien seconden, cijfers en reviews.',
    href: '/#academy',
    voet: 'Over de academy',
  },
  {
    titel: 'moroww advisory',
    tekst: 'Een concrete vraag, zoals een vergunning voor een nieuw adres of een eigen boekingssite? Dan krijg je een plan: wat, wie, wanneer en wat het kost.',
    href: 'https://www.moroww.com/advisory',
    voet: 'Naar advisory',
  },
];

const afspraken = [
  { titel: 'Één aanspreekpunt', tekst: 'Een vaste lijn voor jouw kantoor, voor elk huis in je portefeuille.' },
  { titel: 'Jij blijft de beheerder', tekst: 'De boeking via de collectie komt bij jou. Je eigenaars blijven jouw eigenaars.' },
  { titel: 'Één lijn naar de partners', tekst: 'Je hoeft niet per huis opnieuw te zoeken wie wat doet.' },
];

export default function PropertyManagers() {
  return (
    <div className="wrap">
      <ZHeld
        nr="Voor beheerders"
        titel={<>Jij beheert de huizen.<br />wij brengen de rest samen.</>}
        fotos={[
          { src: '/images/over-hero.jpg', alt: 'Een gast komt binnen in de living van een moroww-huis' },
          { src: '/images/collectie-4.jpg', alt: 'Interieur van een moroww-huis' },
          { src: '/images/woningen/nieuwpoort/the-eight-01.jpg', alt: 'Woonkamer met zicht op de Noordzee' },
        ]}
        lead="In de hub vraag je wat je huizen nodig hebben, en moroww regelt het met de partners die we zelf gebruiken. Plus de academy voor je team. Eén aanspreekpunt, voor je hele portefeuille."
        acties={
          <>
            <a href="#kennismaking" className="z-knop">Vraag een kennismaking</a>
            <Link href="/" className="z-link">Zo werkt de hub</Link>
          </>
        }
      />

      <ZSectie nr="Wat je krijgt" titel="Drie dingen, één aanspreekpunt.">
        <ZRaster items={aanbod} />
      </ZSectie>

      <section className="z-sectie" data-mw-reveal style={{ borderBottom: 0, paddingBottom: 0 }}>
        <div className="z-foto" style={{ aspectRatio: '21 / 9' }}>
          <Image src="/images/over-hero.jpg" alt="Een gast komt binnen in de living van een moroww-huis" fill sizes="(min-width: 1280px) 1200px, 100vw" style={{ objectFit: 'cover' }} />
        </div>
      </section>

      <ZSectie nr="De afspraken" titel="Helder, per huis.">
        <ZTijdlijn items={afspraken} />
      </ZSectie>

      <ZSectieTwee
        id="kennismaking"
        nr="Kennismaking"
        titel="Een gesprek van een half uur."
        tekst={`We bekijken je portefeuille en wat de hub voor jou en je team kan doen. ${site.contact.naam} · ${site.contact.telefoon}`}
      >
        <ContactForm
          merk="hub"
          soort="property-manager"
          knop="Vraag een kennismaking"
          velden={[
            { naam: 'naam', label: 'Naam', verplicht: true },
            { naam: 'bedrijf', label: 'Bedrijf', verplicht: true },
            { naam: 'email', label: 'E-mail', type: 'email', verplicht: true },
            { naam: 'telefoon', label: 'Telefoon', type: 'tel' },
            { naam: 'regio', label: 'Regio', verplicht: true },
            { naam: 'aantal_huizen', label: 'Aantal huizen in beheer', type: 'select', opties: ['1 tot 5', '6 tot 15', '16 tot 40', 'meer dan 40'] },
            { naam: 'bericht', label: 'Waar wil je mee starten?', type: 'textarea' },
          ]}
        />
      </ZSectieTwee>
    </div>
  );
}
