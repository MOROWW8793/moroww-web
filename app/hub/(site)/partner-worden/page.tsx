import { hubLink } from '@/lib/hub/adres';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/merk/ContactForm';
import { ZHeld, ZSectie, ZSectieTwee, ZRaster, ZTijdlijn } from '@/components/merk/Zwitsers';
import { hoeWeKiezen, partnerCategorieen } from '@/lib/merk/hub';

export const metadata: Metadata = { alternates: { canonical: 'https://hub.moroww.com/partner-worden' }, title: 'Partner worden', description: 'Een merk, een vakman of een tool die past bij moroww? Word partner van moroww hub.' };

const stappen = [
  { titel: 'Kennismaking', tekst: 'We bekijken of je aanbod past bij het label, en testen het in de huizen van de collectie.' },
  { titel: 'Voordeel voor leden', tekst: 'Een korting of extra voor de leden van de hub.' },
  { titel: 'In de hub', tekst: 'Een partnerprofiel voor de leden, en de badge voor je eigen site.' },
  { titel: 'Aan het werk', tekst: 'Een merk komt in de huizen van de leden. Een vakman krijgt opdrachten via moroww.' },
];

const soorten = [
  {
    titel: 'Merken',
    tekst: 'Product placement in de huizen van de collectie: gasten gebruiken je product tijdens hun verblijf. Eigenaars die je product plaatsen, krijgen korting bij jou, zo kom je in meer huizen. moroww plaatst het.',
  },
  {
    titel: 'Vakmensen',
    tekst: 'Vraagt een eigenaar iets in jouw regio, dan belt moroww je met het huis, het moment en wat er moet gebeuren. Jij doet het werk, wij houden de eigenaar op de hoogte.',
  },
  {
    titel: 'Tools',
    tekst: 'Software voor wie zelf verhuurt: kalender, prijzen, gastberichten. Met een voordeel voor leden.',
  },
];

export default function PartnerWorden() {
  return (
    <div className="wrap">
      <ZHeld
        nr="Partner worden"
        titel={<>Weinig partners,<br />bewust gekozen.</>}
        fotos={[
          { src: '/images/partners/moro-essentials-sfeer.jpg', alt: 'Producten van MORO Essentials' },
          { src: '/images/partners/nuki-smart-lock.jpg', alt: 'Een Nuki smart lock aan de deur' },
          { src: '/images/hub/tools-laptop.jpg', alt: 'Laptop op tafel in een moroww-huis' },
        ]}
        lead="Een merk, een vakman of een tool die past bij wat gasten in een moroww-huis voelen? Vertel ons wat je doet, in welke regio, en welk voordeel je leden geeft."
        acties={
          <>
            <Link href={hubLink('/merk-aanmelden')} className="z-knop">Meld je merk aan</Link>
            <a href="#aanmelden" className="z-link">Vakman of tool? vertel ons wat je doet</a>
          </>
        }
      />

      <ZSectie nr="Drie soorten partners" titel="Wat je bij ons doet.">
        <ZRaster items={soorten} />
      </ZSectie>

      <ZSectie nr="Hoe we kiezen" titel="Vier vragen, voor elke partner.">
        <ZRaster items={hoeWeKiezen.map(([titel, tekst]) => ({ titel, tekst }))} />
      </ZSectie>

      <ZSectie nr="Zo gaat het" titel="Van kennismaking tot in de huizen.">
        <ZTijdlijn items={stappen} />
      </ZSectie>

      <ZSectieTwee id="aanmelden" nr="Aanmelden" titel="Vertel ons wat je doet.">
        <ContactForm
          merk="hub"
          soort="partner"
          velden={[
            { naam: 'naam', label: 'Naam', verplicht: true },
            { naam: 'bedrijf', label: 'Bedrijf', verplicht: true },
            { naam: 'email', label: 'E-mail', type: 'email', verplicht: true },
            { naam: 'categorie', label: 'Categorie', type: 'select', opties: [...partnerCategorieen.map((c) => c.label), 'andere'] },
            { naam: 'regio', label: 'Regio' },
            { naam: 'bericht', label: 'Wat doe je, en welk voordeel geef je leden', type: 'textarea', verplicht: true },
          ]}
        />
      </ZSectieTwee>
    </div>
  );
}
