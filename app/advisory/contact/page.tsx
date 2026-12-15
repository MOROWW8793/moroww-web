import type { Metadata } from 'next';
import { ContactForm } from '@/components/merk/ContactForm';
import { site } from '@/lib/merk/site';
import { advisoryTekst } from '@/lib/eigenaars/advisory';
import { eigenaarsPad } from '@/lib/eigenaars/taal';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

const talen = (sleutel: 'advisory' | 'advisoryWebsite' | 'advisoryContact') => ({
  'nl-BE': eigenaarsPad(sleutel, 'nl'), en: eigenaarsPad(sleutel, 'en'), fr: eigenaarsPad(sleutel, 'fr'), 'x-default': eigenaarsPad(sleutel, 'nl'),
});

export async function generateMetadata(): Promise<Metadata> {
  const l = await taalVanVerzoek();
  const t = advisoryTekst(l).contact;
  return {
    alternates: { canonical: eigenaarsPad('advisoryContact', l), languages: talen('advisoryContact') },
    title: t.metaTitel,
    description: t.metaBeschrijving,
  };
}

export default async function HowContact() {
  const l = await taalVanVerzoek();
  const t = advisoryTekst(l).contact;
  return (
    <div className="wrap">
      <section className="z-held" style={{ alignItems: 'flex-start' }} data-mw-reveal>
        <div className="z-smal" style={{ gap: 28 }}>
          <span className="z-nr">{t.nr}</span>
          <h1 className="z-h2" style={{ fontSize: 'clamp(2.6rem, 5vw, 4.4rem)' }}>{t.titel}</h1>
          <p className="z-tekst" style={{ fontSize: 18 }}>{t.tekst}</p>
          <p className="z-tekst" style={{ fontWeight: 400, lineHeight: 1.7 }}>
            {site.contact.naam}
            <br />
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            <br />
            <a href={`tel:${site.contact.telefoon.replace(/\s/g, '')}`}>{site.contact.telefoon}</a>
          </p>
        </div>
        <div className="z-breed">
          <ContactForm
            merk="how"
            soort="vraag"
            taal={l}
            velden={[
              { naam: 'naam', label: t.velden.naam, verplicht: true },
              { naam: 'email', label: t.velden.email, type: 'email', verplicht: true },
              { naam: 'telefoon', label: t.velden.telefoon, type: 'tel' },
              { naam: 'adres', label: t.velden.adres },
              { naam: 'onderwerp', label: t.velden.onderwerp, type: 'select', opties: t.velden.onderwerpOpties },
              { naam: 'bericht', label: t.velden.bericht, type: 'textarea', verplicht: true },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
