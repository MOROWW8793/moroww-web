import { hubLink } from '@/lib/hub/adres';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ZHeld, ZSectie, ZSectieTwee, ZRaster, ZRegister, ZTijdlijn } from '@/components/merk/Zwitsers';
import { ledenKrijgen, publiekeMerken, hoeWeKiezen, academyThemas } from '@/lib/merk/hub';
import { soorten } from '@/lib/hub/vragen';
import { VoorWie } from './VoorWie';


export const metadata: Metadata = { alternates: { canonical: '/hub' } };

const stappen = [
  { titel: 'je vraagt', tekst: 'In de hub, of gewoon via WhatsApp of telefoon. Wat moet er gebeuren, in welk huis, en tegen wanneer.' },
  { titel: 'wij plannen in', tekst: 'moroww kiest de partner die het snelst bij het huis kan. Je ziet wie er komt, en wanneer.' },
  { titel: 'het is geregeld', tekst: 'We volgen op tot het klaar is. Je ziet het resultaat met een foto, en zegt hoe het ging.' },
];

const opgevolgd = [
  ['je vraagt het in de hub', 'stap 1'],
  ['een partner in de buurt wordt ingepland', 'stap 2'],
  ['werk gedaan, de foto komt bij jou', 'stap 3'],
  ['jij zegt hoe het ging', 'stap 4'],
];

// De prijs van de hub, op één plek. Excl. btw.
const prijs = {
  bedrag: '29,99 euro',
  kort: 'vanaf 29,99 euro per maand per listing, excl. btw',
  voet: 'Excl. btw. Korting vanaf 5 listings.',
};

const waarom: [string, string][] = [
  ['het hele netwerk, op één plek', 'Vakmensen, experts, software en merken rond je huis. Je volgt alles op dezelfde plek op, zonder vijf nummers in je telefoon.'],
  ['partners die je huis sterker maken', 'Gekozen door moroww, voor wat je huis versterkt en je opbrengst verhoogt.'],
  ['je eigen mensen eerst', 'Wie vandaag voor je werkt, blijft voor je werken. Het netwerk vangt op als iemand niet kan.'],
  ['antwoord binnen 2 uur', 'Moet er tussen twee gasten iets gebeuren, dan lossen wij het op. Vinden we niemand, dan hoor je dat op tijd om zelf nog te schakelen.'],
  ['het label erbij', 'Voldoet je huis aan de moroww-standaard, dan krijgt het het label zonder meerkost.'],
];

// Wat in het lidmaatschap zit, naast de prijs.
const inbegrepen = [
  'vakmensen en experts in de buurt, met opvolging',
  'softwarepartners voor je verhuur',
  'merken in je huis, met korting',
  'shoots en productbeleving van merken',
  'de academy en de ledenbrief',
  'het moroww-label, als je huis de standaard haalt',
];

export default function Hub() {
  return (
    <div className="wrap">
      <ZHeld
        nr="voor eigenaars, beheerders en hotels"
        titel={<>de juiste partners rond je vakantiewoning.</>}
        fotos={[
          { src: '/images/hub/huis-moro-badkamer.jpg', alt: 'Handdoek en MORO-producten in een badkamer van een moroww-huis' },
          { src: '/images/standaard/V2-12.jpg', alt: 'Handdoeken worden klaargelegd op het bed', positie: 'center 70%' },
          { src: '/images/standaard/V2-40.jpg', alt: 'Een gast leest in bed in een moroww-huis' },
        ]}
        lead="De hub brengt je samen met de professionals en de software die je huis versterken en je opbrengst verhogen, en met merken die een plek zoeken voor een shoot of om hun product te laten beleven. Moet er tussen twee gasten iets gebeuren? Wij lossen het op."
        acties={
          <>
            <Link href={hubLink('/aanmelden')} className="z-knop">lid worden</Link>
            <span className="z-klein" style={{ color: 'inherit' }}>{prijs.kort}</span>
            <Link href={hubLink('/inloggen')} className="z-link">al lid? log in</Link>
          </>
        }
        object={
          <figure className="z-object" style={{ margin: 0 }}>
            <div className="z-object-kop"><span>een vraag, opgevolgd</span><span className="z-nr">voorbeeld</span></div>
            <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 21, fontWeight: 500 }}>ramen</span>
              <span className="z-tekst" style={{ fontSize: 15 }}>Kunnen de ramen gepoetst zijn? Er komen gasten.</span>
            </div>
            {opgevolgd.map(([tekst, stap], i) => (
              <div key={tekst} className="z-object-rij">
                <span aria-hidden="true" style={{ flex: '0 0 auto', width: 12, height: 12, borderRadius: '50%', border: '1px solid var(--line)', background: i < 3 ? 'var(--z-accent)' : 'var(--wit)', alignSelf: 'center' }} />
                <span>{tekst}</span>
                <span className="z-nr">{stap}</span>
              </div>
            ))}
            <div className="z-foto" style={{ aspectRatio: '16 / 6' }}>
              <Image src="/images/standaard/V2-12.jpg" alt="Foto van het afgewerkte werk, als bewijs" fill sizes="(min-width: 1024px) 35vw, 100vw" style={{ objectFit: 'cover', objectPosition: 'center 60%' }} />
            </div>
          </figure>
        }
      />

      <ZSectie id="zo" nr="zo werkt het" titel="drie stappen, één aanspreekpunt.">
        <ZTijdlijn items={stappen} />
      </ZSectie>

      <ZSectieTwee nr="wat je kan vragen" titel="alles wat je huis nodig heeft." tekst="Staat het er niet bij? Vraag het toch. moroww zoekt wie het kan.">
        <ZRegister
         
          items={soorten.map((s) => ({ titel: s.label, tekst: s.voorbeeld ? s.voorbeeld.replace(/: $/, '.') : 'Staat het er niet bij? Vraag het toch.' }))}
        />
      </ZSectieTwee>

      <ZSectie id="voorwie" nr="vijf ingangen" titel="voor wie de hub is.">
        <VoorWie />
      </ZSectie>

      <ZSectie nr="wat er in de hub zit" titel="vier dingen, voor leden.">
        <ZRaster items={ledenKrijgen.map(([titel, tekst]) => ({ titel, tekst }))} />
      </ZSectie>

      <section id="merken" className="z-sectie" data-mw-reveal>
        <div className="z-twee">
          <div className="z-smal">
            <span className="z-nr">merken in de huizen</span>
            <h2 className="z-h2">je merk, waar het gebruikt wordt.</h2>
            <p className="z-tekst" style={{ fontSize: 18 }}>
              Gasten gebruiken je product in de badkamer, de keuken of aan de voordeur van een huis uit de collectie. Tijdens hun verblijf, niet in een winkelrek.
            </p>
            <p className="z-tekst" style={{ fontSize: 18 }}>Zoek je een locatie voor een shoot, of een huis waar gasten je product beleven? moroww brengt je in contact met de juiste eigenaars.</p>
            <p className="z-tekst" style={{ fontSize: 18, fontWeight: 500 }}>Zet je als eigenaar hun producten in je huis, dan krijg je korting bij die merken.</p>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              <span className="z-nr" style={{ display: 'block', padding: '14px 0 6px' }}>hoe we kiezen</span>
              {hoeWeKiezen.map(([t]) => (
                <span key={t} style={{ display: 'block', padding: '10px 0', borderBottom: '1px solid var(--line)', fontSize: 16 }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="z-breed" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div className="z-tegels">
              {publiekeMerken.map((m) => (
                <a key={m.naam} href={m.url} target="_blank" rel="noopener noreferrer" style={{ minHeight: 200 }}>
                  <span className="z-nr">{m.categorie}</span>
                  <span style={{ fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em' }}>{m.naam}</span>
                  <span className="z-tekst" style={{ fontSize: 16 }}>{m.wat}</span>
                  <span style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 15 }}>
                    <span>voor eigenaars in de hub</span>
                    <span style={{ fontWeight: 500 }}>korting</span>
                  </span>
                </a>
              ))}
              <Link href="/hub/partner-worden" className="z-tegel-accent" style={{ flexBasis: '100%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 20, fontWeight: 500 }}>jouw merk in de collectie?</span>
                <span className="z-link" style={{ fontSize: 16 }}>vertel ons over je product →</span>
              </Link>
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'baseline', padding: '14px 0' }}>
                <span style={{ fontSize: 20, fontWeight: 500 }}>en de vakmensen en software</span>
                <span className="z-nr">via moroww</span>
              </div>
              {[
                ['schoonmaak en dieptereiniging', 'Voor wat tussen twee verblijven moet gebeuren.'],
                ['interieurfotografie', 'Foto\'s volgens de moroww-standaard, voor je listings en je eigen site.'],
                ['softwarepartners', 'Tools die je verhuur makkelijker maken en je opbrengst verhogen, via moroww.'],
              ].map(([naam, tekst]) => (
                <div key={naam} style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 24px', padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
                  <span style={{ flex: '1 1 220px', fontSize: 18 }}>{naam}</span>
                  <span className="z-tekst" style={{ flex: '2 1 300px', fontSize: 16 }}>{tekst}</span>
                </div>
              ))}
              <p className="z-klein" style={{ paddingTop: 12 }}>Wie ze zijn, zie je als lid in de hub. Elke opdracht loopt via ons, met opvolging en foto.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="academy" className="z-sectie" data-mw-reveal>
        <div className="z-twee" style={{ alignItems: 'stretch' }}>
          <div className="z-foto" style={{ flex: '1 1 360px', minHeight: 420 }}>
            <Image src="/images/standaard/V2-40.jpg" alt="Een gast leest in bed in een moroww-huis" fill sizes="(min-width: 1024px) 35vw, 100vw" style={{ objectFit: 'cover' }} />
          </div>
          <div className="z-smal" style={{ flex: '999 1 520px' }}>
            <span className="z-nr">academy en ledenbrief</span>
            <h2 className="z-h2">kleine sessies, in een moroww-huis.</h2>
            <p className="z-tekst" style={{ fontSize: 18 }}>Voor eigenaars, hosts en de teams van property managers. En één keer per maand een ledenbrief met wat er verandert.</p>
            <ZRegister items={academyThemas.map(([titel, tekst]) => ({ titel, tekst }))} />
            <Link href="/hub/academy" className="z-link">naar de academy →</Link>
          </div>
        </div>
      </section>

      {/* Lid worden: links waarom, rechts de prijs met wat erin zit. */}
      <section id="lid" className="z-sectie" data-mw-reveal>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="z-nr">lid worden</span>
            <h2 className="z-h2" style={{ marginTop: 16 }}>één lidmaatschap, het hele netwerk rond je huis.</h2>
            <ol className="m-0 mt-10 list-none border-t border-[rgba(26,26,26,.12)] p-0">
              {waarom.map(([titel, tekst], n) => (
                <li key={titel} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-[rgba(26,26,26,.12)] py-6">
                  <span className="text-[13px] tabular-nums text-[#5F5148]" style={{ paddingTop: 6 }}>{String(n + 1).padStart(2, '0')}</span>
                  <div>
                    <span className="block text-[clamp(1.3rem,2vw,1.6rem)] font-medium leading-tight tracking-[-0.015em]">{titel}</span>
                    <span className="z-tekst mt-2 block" style={{ fontSize: 16 }}>{tekst}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-[32px] border border-white/70 bg-white/75 p-8 shadow-[0_40px_80px_-50px_rgba(26,26,26,.45)] backdrop-blur-xl">
              <span className="z-nr">moroww hub</span>
              <p className="m-0 mt-4 flex items-baseline gap-2">
                <span className="text-[clamp(3rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.04em]">€ 29,99</span>
              </p>
              <p className="z-tekst mt-2" style={{ fontSize: 16 }}>per maand, per listing, excl. btw. Korting vanaf 5 listings.</p>
              <ul className="m-0 mt-6 list-none border-t border-[rgba(26,26,26,.1)] p-0">
                {inbegrepen.map((t) => (
                  <li key={t} className="flex items-start gap-3 border-b border-[rgba(26,26,26,.1)] py-3 text-[15px]">
                    <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rounded-full" style={{ background: 'var(--z-accent)' }} />
                    {t}
                  </li>
                ))}
              </ul>
              <Link href={hubLink('/aanmelden')} className="z-knop mt-7 w-full justify-center">word lid</Link>
              <p className="z-klein mt-4 text-center">
                al lid? <Link href={hubLink('/inloggen')} className="underline underline-offset-4">log in</Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4 border-t border-[rgba(26,26,26,.12)] pt-8">
          <span className="text-[clamp(1.3rem,2vw,1.6rem)] font-medium tracking-[-0.015em]">een vakman, softwarepartner of merk?</span>
          <Link href="/hub/partner-worden" className="z-link">word partner van de hub →</Link>
        </div>
      </section>
    </div>
  );
}
