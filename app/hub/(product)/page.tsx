import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { MerkTeken, Logo } from '@/components/merk/Logo';
import { publiekeMerken, academyThemas } from '@/lib/merk/hub';
import { soorten } from '@/lib/hub/vragen';
import { site } from '@/lib/merk/site';
import '@/components/hub/product.css';

// hub.moroww.com: de productpagina. Donkere techlook, dezelfde als het inloggen.
// Het venster bovenaan toont het product zelf (de tabel per huis); de cijfers
// erin zijn een voorbeeld en dat staat erbij.

export const metadata: Metadata = {
  alternates: { canonical: 'https://hub.moroww.com' },
  title: { absolute: 'moroww hub · de juiste partners rond je vakantiewoning' },
};

// De prijs van de hub, op één plek. Excl. btw.
const prijs = { bedrag: '29,99', voet: 'Per maand, per listing, excl. btw. Korting vanaf 5 listings.' };

const stappen = [
  { titel: 'Je vraagt', tekst: 'In de hub, of gewoon via WhatsApp of telefoon. Wat moet er gebeuren, in welk huis, en tegen wanneer.' },
  { titel: 'Wij plannen in', tekst: 'De hub zoekt de partner die het snelst bij het huis kan. Je ziet wie er komt, en wanneer.' },
  { titel: 'Het is geregeld', tekst: 'We volgen op tot het klaar is. Je ziet het resultaat met een foto en zegt hoe het ging.' },
];

const waarom: [string, string][] = [
  ['het hele netwerk, op één plek', 'Vakmensen, software en merken rond je huis. Alles op dezelfde plek opgevolgd, zonder vijf nummers in je telefoon.'],
  ['je eigen mensen eerst', 'Wie vandaag voor je werkt, blijft voor je werken. Het netwerk vangt op als iemand niet kan.'],
  ['partners die je huis sterker maken', 'Gekozen door moroww, voor wat je huis versterkt en je opbrengst verhoogt. Eerst getest in de huizen van de collectie.'],
  ['het label erbij', 'Voldoet je huis aan de moroww-standaard, dan krijgt het het label zonder meerkost.'],
];

const inbegrepen = [
  'vakmensen en experts in de buurt, met opvolging',
  'softwarepartners voor je verhuur',
  'merken in je huis, met korting',
  'shoots en productbeleving van merken',
  'de academy en de ledenbrief',
  'het moroww-label, als je huis de standaard haalt',
];

// Het voorbeeld in het venster bovenaan.
const voorbeeldHuizen = [
  { huis: 'Villa aan de duinen, De Panne', binnen: 0, ingepland: 1, geregeld: 4, volgende: 'morgen 9u30' },
  { huis: 'Hoeve in het Meetjesland', binnen: 1, ingepland: 0, geregeld: 2, volgende: 'vandaag 16u' },
  { huis: 'Appartement op de dijk, Nieuwpoort', binnen: 0, ingepland: 0, geregeld: 7, volgende: '' },
  { huis: 'Loft in Gent', binnen: 0, ingepland: 0, geregeld: 3, volgende: '' },
];

export default function Hub() {
  const tel = site.contact.telefoon;
  return (
    <div className="hp">
      <header className="hp-kop">
        <div className="hp-wrap hp-kop-binnen">
          <Link href="/" className="hp-logo" aria-label="moroww hub"><MerkTeken merk="hub" op="donker" size={24} /></Link>
          <nav aria-label="Hub" className="hp-nav">
            <a href="#hoe">Zo werkt het</a>
            <Link href="/property-managers">Voor beheerders</Link>
            <Link href="/partner-worden">Partner worden</Link>
            <Link href="/inloggen">Inloggen</Link>
          </nav>
          <Link href="/aanmelden" className="hp-knop hp-knop-klein">Word lid</Link>
        </div>
      </header>

      <main>
        {/* ---------- bovenaan: de belofte en het product ---------- */}
        <section className="hp-held">
          <div className="hp-wrap hp-held-binnen">
            <div className="hp-held-tekst">
              <p className="hp-voor">Voor eigenaars, beheerders en hotels</p>
              <h1 className="hp-titel">De juiste partners rond je vakantiewoning.</h1>
              <p className="hp-lead">Vakmensen, software en merken die je huis versterken en je opbrengst verhogen. Moet er tussen twee gasten iets gebeuren, dan vraag je het in de hub en lossen wij het op.</p>
              <div className="hp-acties">
                <Link href="/aanmelden" className="hp-knop">Word lid</Link>
                <a href="#hoe" className="hp-knop-lijn">Zo werkt het</a>
              </div>
              <p className="hp-prijsregel">Vanaf <b>€ {prijs.bedrag}</b> per maand per listing, excl. btw</p>
            </div>

            <div className="hp-venster" aria-label="Voorbeeld van de hub: je huizen en wat er loopt">
              <div className="hp-venster-balk" aria-hidden>
                <span /><span /><span />
                <em>hub.moroww.com/leden</em>
              </div>
              <div className="hp-venster-kop">
                <div>
                  <p className="hp-venster-groet">Goeiemorgen, Sofie.</p>
                  <p className="hp-venster-sub">4 huizen in de hub</p>
                </div>
                <span className="hp-voorbeeld">Voorbeeld</span>
              </div>
              <div className="hp-cijfers">
                <div><b>2</b><span>Lopen nu</span></div>
                <div><b>16</b><span>Geregeld</span></div>
                <div><b>1u 48</b><span>Van vraag tot geregeld</span></div>
              </div>
              <table className="hp-tabel">
                <thead>
                  <tr><th>Huis</th><th>Binnen</th><th>Ingepland</th><th>Geregeld</th></tr>
                </thead>
                <tbody>
                  {voorbeeldHuizen.map((h, i) => (
                    <tr key={h.huis} className={i === 1 ? 'hp-rij-live' : ''}>
                      <td>{h.huis}<span>{h.volgende ? `Eerstvolgende ${h.volgende}` : 'Niets open'}</span></td>
                      {i === 1 ? (
                        <>
                          <td><span className="hp-wissel"><span className="hp-w1">1</span><span className="hp-w2 hp-nul">0</span></span></td>
                          <td><span className="hp-wissel"><span className="hp-w1 hp-nul">0</span><span className="hp-w2">1</span></span></td>
                        </>
                      ) : (
                        <>
                          <td className={h.binnen ? '' : 'hp-nul'}>{h.binnen}</td>
                          <td className={h.ingepland ? '' : 'hp-nul'}>{h.ingepland}</td>
                        </>
                      )}
                      <td>{h.geregeld}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="hp-melding" aria-hidden>
                <span className="hp-melding-punt" />
                <p><b>Ingepland.</b> Een partner op 3,1 km komt vandaag om 13u voor de extra schoonmaak.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- zo werkt het ---------- */}
        <section className="hp-sectie" id="hoe" aria-labelledby="hoe-titel">
          <div className="hp-wrap">
            <h2 id="hoe-titel" className="hp-h2">Jij vraagt, wij regelen.</h2>
            <p className="hp-intro">Eén aanspreekpunt voor alles wat je huis tussen twee verblijven nodig heeft.</p>
            <ol className="hp-stappen">
              {stappen.map((s, i) => (
                <li key={s.titel}>
                  <span className="hp-stapnr">{i + 1}</span>
                  <h3>{s.titel}</h3>
                  <p>{s.tekst}</p>
                </li>
              ))}
            </ol>

            <div className="hp-volgorde">
              <div className="hp-volgorde-tekst">
                <h3>Wie krijgt je vraag?</h3>
                <p>De hub vraagt het eerst aan wie al voor jou werkt. Kan die niet, dan gaat de vraag naar een partner in de buurt, en daarna naar de rest van het netwerk. Vinden we niemand, dan hoor je dat binnen de 2 uur, op tijd om zelf nog te schakelen.</p>
              </div>
              <ol className="hp-schema" aria-label="De volgorde waarin partners je vraag krijgen">
                <li><b>Je eigen partner</b><span>Wie vandaag al voor je werkt</span></li>
                <li><b>Een partner van moroww</b><span>Dicht bij het huis, gekozen door ons</span></li>
                <li><b>Het netwerk</b><span>Wie in de regio kan</span></li>
                <li className="hp-schema-belofte"><b>Binnen 2 uur</b><span>Een antwoord, ook als niemand kan</span></li>
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- wat je kan vragen ---------- */}
        <section className="hp-sectie hp-sectie-smal" aria-labelledby="vragen-titel">
          <div className="hp-wrap hp-twee">
            <div>
              <h2 id="vragen-titel" className="hp-h2">Wat je kan vragen.</h2>
              <p className="hp-intro">Staat het er niet bij? Vraag het toch. moroww zoekt wie het kan.</p>
            </div>
            <ul className="hp-chips">
              {soorten.map((s) => <li key={s.sleutel}>{s.label}</li>)}
            </ul>
          </div>
        </section>

        {/* ---------- waarom ---------- */}
        <section className="hp-sectie" aria-labelledby="waarom-titel">
          <div className="hp-wrap hp-twee">
            <div className="hp-waarom-beeld">
              <Image src="/images/hub/huis-moro-badkamer.jpg" alt="Handdoek en MORO-producten in een badkamer van een moroww-huis" fill sizes="(min-width: 960px) 40vw, 100vw" style={{ objectFit: 'cover' }} />
            </div>
            <div>
              <h2 id="waarom-titel" className="hp-h2">Waarom eigenaars lid worden.</h2>
              <dl className="hp-lijst">
                {waarom.map(([t, x]) => (
                  <div key={t}><dt>{t}</dt><dd>{x}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- merken en software ---------- */}
        <section className="hp-sectie" aria-labelledby="merken-titel">
          <div className="hp-wrap">
            <h2 id="merken-titel" className="hp-h2">Merken en software, met een voordeel.</h2>
            <p className="hp-intro">Zet je hun producten in je huis, dan krijg je korting. Merken die een locatie zoeken voor een shoot of productbeleving, brengen we in contact met de juiste eigenaars. De vakmensen zie je als lid in de hub.</p>
            <ul className="hp-merken">
              {publiekeMerken.map((m) => (
                <li key={m.naam}>
                  <b>{m.naam}</b>
                  <span>{m.wat}</span>
                  <em>{m.categorie}</em>
                </li>
              ))}
              <li className="hp-merk-open">
                <b>Jouw merk of tool?</b>
                <span>Past het bij de huizen van moroww, dan horen we het graag.</span>
                <Link href="/partner-worden">Word partner</Link>
              </li>
            </ul>
          </div>
        </section>

        {/* ---------- academy ---------- */}
        <section className="hp-sectie" id="academy" aria-labelledby="academy-titel">
          <div className="hp-wrap hp-twee">
            <div>
              <h2 id="academy-titel" className="hp-h2">De academy.</h2>
              <p className="hp-intro">Kleine sessies in een moroww-huis, voor eigenaars, hosts en de teams van beheerders. En één keer per maand de ledenbrief met wat er verandert. Leden schrijven zich in via de hub.</p>
            </div>
            <dl className="hp-lijst hp-lijst-compact">
              {academyThemas.map(([t, x]) => (
                <div key={t}><dt>{t}</dt><dd>{x}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- lid worden ---------- */}
        <section className="hp-sectie" id="lid-worden" aria-labelledby="lid-titel">
          <div className="hp-wrap hp-twee hp-lid">
            <div>
              <h2 id="lid-titel" className="hp-h2">Één lidmaatschap, het hele netwerk rond je huis.</h2>
              <div className="hp-mens">
                <Image src="/images/noam-portret.jpg" alt="Noam, oprichter van moroww" width={56} height={56} className="hp-mens-foto" />
                <p>Je praat met moroww, niet met een loket. Vragen over de hub? Bel of stuur Noam een bericht: <a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a></p>
              </div>
            </div>
            <div className="hp-prijs">
              <p className="hp-prijs-naam">moroww hub</p>
              <p className="hp-prijs-bedrag"><span>€</span>{prijs.bedrag}</p>
              <p className="hp-prijs-voet">{prijs.voet}</p>
              <ul>
                {inbegrepen.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <Link href="/aanmelden" className="hp-knop">Word lid</Link>
              <p className="hp-prijs-login">Al lid? <Link href="/inloggen">Log in</Link></p>
            </div>
          </div>
        </section>

        {/* ---------- doorverwijzen ---------- */}
        <section className="hp-sectie hp-sectie-smal">
          <div className="hp-wrap hp-door">
            <Link href="/property-managers">
              <b>Beheer je huizen voor anderen?</b>
              <span>De hub voor beheerders: één aanspreekpunt voor je hele portefeuille.</span>
            </Link>
            <Link href="/partner-worden">
              <b>Een vakman, softwarepartner of merk?</b>
              <span>Word partner van de hub en kom in de huizen van moroww.</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="hp-voet">
        <div className="hp-wrap hp-voet-binnen">
          <nav aria-label="Merkfamilie" className="hp-familie">
            <a href="https://www.moroww.com/"><Logo height={14} ink="#F4EFE9" /></a>
            <a href="https://www.moroww.com/advisory"><MerkTeken merk="advisory" op="donker" size={16} /></a>
            <Link href="/"><MerkTeken merk="hub" op="donker" size={16} /></Link>
          </nav>
          <p>
            <span>{site.bedrijf}</span>
            <span>{site.ondernemingsnummer}</span>
            <a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a>
            <a href="https://www.moroww.com/privacy">Privacy</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
