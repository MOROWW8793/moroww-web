import { Link } from '@/i18n/navigation'

// Drie blokken onder de deuren op de home (nov 2026): wat het label voor een
// gast betekent, wat gasten zeggen, en waarom moroww bestaat. Bovenaan de
// home verandert niets; dit geeft bezoekers en zoekmachines meer om te lezen.

type Props = { locale: string }

const reviews = [
  {
    tekst:
      'Een uiterst proper appartement, smaakvol en modern ingericht met alle oog op comfort. Prachtig uitzicht, niks op aan te merken. Zou zeker opnieuw huren.',
    naam: 'Stephen',
    huis: 'The Sixteenth, Oostende',
  },
  {
    tekst:
      'Kaarsen stonden ons op te wachten, het rook er heerlijk, het was verwarmd bij aankomst. De rust van deze plek is ongeëvenaard. We voelden ons helemaal thuis.',
    naam: 'Sabrina',
    huis: 'Chalet Anna-Helena, Ursel',
  },
  {
    tekst:
      'Verblijven in de hottub terwijl je naar de sterren kijkt met het kampvuur: perfect. Een uitzonderlijke plek.',
    naam: 'Lucie',
    huis: 'The Cozy Relax Home, Beernem',
  },
]

export function HomeVerhaal({ locale }: Props) {
  const nl = locale === 'nl'
  const fr = locale === 'fr'

  const beloftes = nl
    ? [
        ['wij zijn er geweest', 'Elk huis wordt fysiek bezocht voor het in de collectie komt. Niet op basis van foto’s, maar ter plaatse.'],
        ['vier regels', 'Geen spoor van de vorige gast, een badkamer zonder één haar, vers linnen bij elke gast, en alles klaar vóór aankomst. Geen uitzonderingen.'],
        ['elk jaar opnieuw', 'Een huis krijgt het label niet voor altijd. Elk jaar komen we terug, en lezen we wat gasten schrijven.'],
      ]
    : fr
      ? [
          ['nous y sommes allés', 'Chaque maison est visitée physiquement avant d’entrer dans la collection. Pas sur photos, sur place.'],
          ['quatre règles', 'Aucune trace du voyageur précédent, une salle de bain sans un seul cheveu, du linge frais pour chaque voyageur, et tout prêt avant l’arrivée. Sans exception.'],
          ['chaque année à nouveau', 'Une maison ne garde pas le label pour toujours. Nous revenons chaque année, et nous lisons ce que les voyageurs écrivent.'],
        ]
      : [
        ['we have been there', 'Every home is visited in person before it joins the collection. Not from photos, on site.'],
        ['four rules', 'No trace of the last guest, a bathroom without one hair, fresh linen for every guest, and everything ready before arrival. No exceptions.'],
        ['every year again', 'A home does not keep the label forever. We come back every year, and read what guests write.'],
      ]

  return (
    <>
      {/* WAT HET LABEL BETEKENT VOOR EEN GAST */}
      <section className="w-full px-6 md:px-12 py-mw-10 mt-mw-10 border-t border-moroww-rule">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-mw-6">
          <div>
            <h2 className="text-h2 text-moroww-dark text-balance">
              {nl ? 'je weet vooraf wat je krijgt.' : fr ? 'vous savez ce que vous obtenez, avant de partir.' : 'you know what you get, before you go.'}
            </h2>
            <p className="mt-mw-4 text-body text-moroww-ink-2">
              {nl
                ? 'Elk huis in de collectie draagt het moroww-label. Dat betekent dat iemand van ons er was, het huis doorliep zoals jij het zou doen, en het pas toeliet toen alles klopte: het slot, de warmte, het licht, de geur en het gewone.'
                : fr ? 'Chaque maison de la collection porte le label moroww. Quelqu\'un de notre équipe y est allé, l\'a parcourue comme vous le feriez, et ne l\'a laissée entrer que lorsque tout était juste : la serrure, la chaleur, la lumière, le parfum et l\'ordinaire.' : 'Every home in the collection carries the moroww label. Someone from our team was there, walked through it as you would, and only let it in when everything was right: the lock, the warmth, the light, the scent and the ordinary.'}
            </p>
            <Link
              href="/de-standaard"
              className="mt-mw-5 inline-block text-body text-moroww-dark underline underline-offset-4 decoration-moroww-label"
            >
              {nl ? 'zo verloopt ons bezoek' : fr ? 'comment se déroule notre visite' : 'how our visit works'}
            </Link>
          </div>
          <ol className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-mw-5">
            {beloftes.map(([titel, tekst], i) => (
              <li key={titel} className="rounded-3xl border border-moroww-rule bg-white/70 p-mw-5">
                <h3 className="text-h3 text-moroww-dark">{titel}</h3>
                <p className="mt-mw-2 text-body text-moroww-ink-2">{tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WAT GASTEN ZEGGEN */}
      <section className="w-full px-6 md:px-12 py-mw-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-mw-4">
            <div>
              <h2 className="text-h2 text-moroww-dark text-balance">
                {nl ? 'geen beloften. alleen ervaringen.' : fr ? 'pas de promesses. seulement des expériences.' : 'no promises. only experiences.'}
              </h2>
            </div>
          </div>
          <div className="mt-mw-6 grid grid-cols-1 md:grid-cols-3 gap-mw-5">
            {reviews.map((r, i) => (
              <figure
                key={r.naam}
                className={`flex flex-col justify-between gap-mw-5 rounded-3xl p-mw-6 ${i === 1 ? 'bg-moroww-dark text-white' : 'bg-white text-moroww-dark border border-moroww-rule'}`}
              >
                <blockquote className="text-body-lg leading-relaxed">“{r.tekst}”</blockquote>
                <figcaption className={`pt-mw-4 border-t ${i === 1 ? 'border-white/15' : 'border-moroww-rule'}`}>
                  <p className="text-body font-semibold">{r.naam}</p>
                  <p className={`text-audit mt-1 ${i === 1 ? 'text-white/60' : 'text-moroww-ink-2'}`}>{r.huis}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* WAAROM MOROWW */}
      <section className="w-full px-6 md:px-12 py-mw-10 mb-mw-8 lg:mb-mw-12">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-mw-8">
          <div>
            <h2 className="text-h2 md:text-[clamp(2.25rem,4vw,3.5rem)] md:leading-[1.05] text-moroww-dark max-w-[16ch] text-balance">
              {nl ? 'de juiste mensen samen. zodat het eenvoudig wordt.' : fr ? 'les bonnes personnes réunies. pour que cela devienne simple.' : 'the right people together. so it becomes simple.'}
            </h2>
          </div>
          <div className="flex flex-col gap-mw-4 text-body-lg text-moroww-dark">
            {nl ? (
              <>
                <p>
                  Een goed verblijf hangt af van veel mensen: wie poetst, wie het linnen brengt, wie de regels kent,
                  wie de gast verwelkomt. Voor een eigenaar is dat een puzzel, voor een gast een gok.
                </p>
                <p>
                  Wij brengen die mensen samen rond één standaard. Eigenaars krijgen één aanspreekpunt, gasten weten
                  vooraf wat ze krijgen.
                </p>
                <p className="text-body text-moroww-ink-2">Noam en Brent, oprichters</p>
              </>
            ) : fr ? (
              <>
                <p>
                  Un bon séjour dépend de beaucoup de monde : qui nettoie, qui apporte le linge, qui connaît les règles,
                  qui accueille le voyageur. Pour un propriétaire, c&apos;est un puzzle, pour un voyageur un pari.
                </p>
                <p>
                  Nous réunissons ces personnes autour d&apos;un seul standard. Les propriétaires ont un seul
                  interlocuteur, les voyageurs savent à l&apos;avance ce qu&apos;ils obtiennent.
                </p>
                <p className="text-body text-moroww-ink-2">Noam et Brent, fondateurs</p>
              </>
            ) : (
              <>
                <p>
                  A good stay depends on many people: who cleans, who brings the linen, who knows the rules, who
                  welcomes the guest. For an owner that is a puzzle, for a guest a gamble.
                </p>
                <p>
                  We bring those people together around one standard. Owners get one point of contact, guests know
                  what they get before they arrive.
                </p>
                <p className="text-body text-moroww-ink-2">Noam and Brent, founders</p>
              </>
            )}
            <div className="mt-mw-2 flex flex-wrap gap-x-mw-5 gap-y-mw-2 text-body">
              <Link href="/over-moroww" className="underline underline-offset-4 decoration-moroww-label">
                {nl ? 'lees ons verhaal' : fr ? 'lire notre histoire' : 'read our story'}
              </Link>
              {nl && (
                <Link href="/voor-eigenaars" className="underline underline-offset-4 decoration-moroww-label">
                  wat we eigenaars bieden
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
