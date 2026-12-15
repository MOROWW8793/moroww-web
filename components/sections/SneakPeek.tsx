import Image from 'next/image'
import { AuditLijn } from '@/components/AuditLijn'

/**
 * WP O — sneak peek van panden die nog niet publiek te boeken zijn.
 * Vervangt het oude "binnenkort"-tekstblok op /collectie en /the-shore,
 * en verschijnt op home tussen het woningraster en de aankomstsequentie.
 *
 * Bewust géén link naar een pandpagina en géén prijs of oppervlakte —
 * de teasers wachten op fotoshoot + copy en zitten daarom niet in de
 * `woningen`-array (liveWoningen, sitemap en generateStaticParams tonen ze
 * dus niet). Data staat lokaal in `TEASERS` hieronder.
 *
 * Component is puur presentatie (geen hooks, geen 'use client'), zodat
 * hij zowel in server- (home, /the-shore) als client-componenten
 * (CollectieStatisch) inzetbaar is.
 */

type TeaserFoto = { src: string; alt: { nl: string; en: string; fr: string } }
type Teaser = {
  naam: string
  plaats: { nl: string; en: string; fr: string }
  fotos: [TeaserFoto, TeaserFoto, TeaserFoto]
}

const TEASERS: Teaser[] = []

export function SneakPeek({ locale }: { locale: string }) {
  if (TEASERS.length === 0) return null
  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  const pick = (v: { nl: string; en: string; fr: string }) => (isNl ? v.nl : isFr ? v.fr : v.en)

  return (
    <section className="w-full px-6 md:px-16 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <AuditLijn density="quiet" items={[isNl ? 'binnenkort' : isFr ? 'bientôt' : 'coming soon']} />
        <h2 className="mt-mw-4 text-h2 text-moroww-dark max-w-[52ch]">
          {isNl ? 'een nieuwe woning aan de kust.' : isFr ? 'une nouvelle maison à la côte.' : 'a new home on the coast.'}
        </h2>
        <div className="mt-mw-8 flex flex-col gap-mw-8">
          {TEASERS.map((teaser) => (
            <div key={teaser.naam}>
              <p className="text-audit text-moroww-ink-2">
                {teaser.naam} · {pick(teaser.plaats)}
              </p>
              <div className="mt-mw-3 grid grid-cols-1 md:grid-cols-3 gap-2">
                {/* Groot beeld: op desktop 2 kolommen breed, op mobiel volle
                    breedte. */}
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl md:col-span-2">
                  <Image
                    src={teaser.fotos[0].src}
                    alt={pick(teaser.fotos[0].alt)}
                    fill
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                {/* Twee kleinere beelden: mobiel 2 kolommen naast elkaar,
                    desktop verticaal gestapeld in één kolom. */}
                <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                  {[1, 2].map((i) => (
                    <div key={i} className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                      <Image
                        src={teaser.fotos[i].src}
                        alt={pick(teaser.fotos[i].alt)}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
