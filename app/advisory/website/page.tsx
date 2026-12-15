import type { Metadata } from 'next';
import Image from 'next/image';
import { ContactForm } from '@/components/merk/ContactForm';
import { ZHeld, ZSectie, ZSectieTwee, ZRaster, ZRegister, ZTijdlijn } from '@/components/merk/Zwitsers';
import { site } from '@/lib/merk/site';
import { advisoryTekst } from '@/lib/eigenaars/advisory';
import { eigenaarsPad, hubAdres } from '@/lib/eigenaars/taal';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

const talen = (sleutel: 'advisory' | 'advisoryWebsite' | 'advisoryContact') => ({
  'nl-BE': eigenaarsPad(sleutel, 'nl'), en: eigenaarsPad(sleutel, 'en'), fr: eigenaarsPad(sleutel, 'fr'), 'x-default': eigenaarsPad(sleutel, 'nl'),
});

export async function generateMetadata(): Promise<Metadata> {
  const l = await taalVanVerzoek();
  const t = advisoryTekst(l).website;
  return {
    alternates: { canonical: eigenaarsPad('advisoryWebsite', l), languages: talen('advisoryWebsite') },
    title: t.metaTitel,
    description: t.metaBeschrijving,
  };
}

export default async function Website() {
  const l = await taalVanVerzoek();
  const t = advisoryTekst(l).website;
  return (
    <div className="wrap">
      <ZHeld
        nr={t.nr}
        titel={<>{t.titel[0]}<br />{t.titel[1]}</>}
        fotos={[
          { src: '/images/collectie-3.jpg', alt: t.fotoAlts[0] },
          { src: '/images/woningen/nieuwpoort/the-eight-01.jpg', alt: t.fotoAlts[1] },
        ]}
        lead={t.lead}
        acties={
          <>
            <a href="#aanvraag" className="z-knop">{t.knop}</a>
            <a href="#hoe" className="z-link">{t.linkHoe}</a>
          </>
        }
        object={
          <figure className="z-object" style={{ margin: 0 }} aria-label={t.voorbeeldAria}>
            <div className="z-object-kop"><span>{t.voorbeeld.domein}</span><span className="z-nr">{t.voorbeeld.label}</span></div>
            <div className="z-foto" style={{ aspectRatio: '16 / 10' }}>
              <Image src="/images/collectie-3.jpg" alt={t.fotoAlts[0]} fill sizes="(min-width: 900px) 40vw, 100vw" style={{ objectFit: 'cover' }} />
            </div>
            <div className="z-object-rij" style={{ borderTop: '1px solid var(--line)', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 500 }}>{t.voorbeeld.huis}</span>
              <span className="z-nr">{t.voorbeeld.velden}</span>
              <span className="z-knop" style={{ minHeight: 36, padding: '0 14px', fontSize: 14 }} aria-hidden="true">{t.voorbeeld.boek}</span>
            </div>
          </figure>
        }
      />

      <ZSectieTwee nr={t.inbegrepenNr} titel={t.inbegrepenTitel}>
        <ZRegister items={t.inbegrepen} />
      </ZSectieTwee>

      <ZSectie id="hoe" nr={t.waaromNr} titel={t.waaromTitel}>
        <ZRaster items={t.waarom} />
      </ZSectie>

      <ZSectie nr={t.stappenNr} titel={t.stappenTitel}>
        <ZTijdlijn items={t.stappen} />
      </ZSectie>

      <section className="z-sectie" data-mw-reveal>
        <div className="z-tegels">
          <div>
            <span className="z-nr">{t.toolsNr}</span>
            <span className="z-h3">{t.toolsTitel}</span>
            <p className="z-tekst">{t.toolsTekst}</p>
            <a href={hubAdres(l)} className="z-link" style={{ fontSize: 16 }}>{t.toolsLink}</a>
          </div>
        </div>
      </section>

      <ZSectieTwee
        id="aanvraag"
        nr={t.aanvraagNr}
        titel={t.aanvraagTitel}
        tekst={`${site.contact.naam} · ${site.contact.telefoon}`}
      >
        <ContactForm
          merk="how"
          soort="website"
          knop={t.knop}
          taal={l}
          velden={[
            { naam: 'naam', label: t.velden.naam, verplicht: true },
            { naam: 'email', label: t.velden.email, type: 'email', verplicht: true },
            { naam: 'adres', label: t.velden.adres, verplicht: true },
            { naam: 'kanalen', label: t.velden.kanalen, type: 'select', opties: t.velden.kanalenOpties },
            { naam: 'bericht', label: t.velden.bericht, type: 'textarea' },
          ]}
        />
      </ZSectieTwee>
    </div>
  );
}
