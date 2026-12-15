import Image from 'next/image'
import Link from 'next/link'
import { CalendarCheck, Lock, Moon } from 'lucide-react'
import type { Woning } from '@/lib/woningen'
import { GEZELSCHAPPEN, GEZELSCHAP_INGANG, GEZELSCHAP_NAAM, ideaalVoor, type Gezelschap } from '@/lib/gezelschap'

// Homepage (dec 2026): kies op gezelschap in plaats van op streek. Gasten
// vinden sneller het juiste huis, en kiezen zelf een huis dat bij hen past.

export function MetWieIngangen({ woningen, locale }: { woningen: Woning[]; locale: string }) {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const prefix = nl ? '/collectie' : fr ? '/fr/collection' : '/en/collection'
  // Per kaart een ander huis als beeld, het meest typerende eerst: het
  // kleinste huis voor koppels, het grootste voor groepen.
  const gebruikt = new Set<string>()
  const kaarten = GEZELSCHAPPEN.map((g) => {
    const huizen = woningen.filter((w) => ideaalVoor(w).includes(g))
    const volgorde = [...huizen].sort((a, b) => {
      const d = (a.maxGasten ?? 0) - (b.maxGasten ?? 0)
      return g === 'samen' ? -d : g === 'koppels' ? d : Math.abs((a.maxGasten ?? 0) - 6) - Math.abs((b.maxGasten ?? 0) - 6)
    })
    const keuze = volgorde.find((w) => !gebruikt.has(w.id)) ?? volgorde[0]
    if (keuze) gebruikt.add(keuze.id)
    return { g, aantal: huizen.length, foto: keuze?.heroFoto }
  }).filter((k) => k.aantal > 0 && k.foto)

  return (
    <section className="w-full px-6 md:px-12 mt-mw-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-h2 text-moroww-dark">{nl ? 'Met wie ga je?' : fr ? 'Avec qui partez-vous ?' : 'Who are you going with?'}</h2>
        <div className="mt-mw-5 grid grid-cols-1 gap-mw-4 md:grid-cols-3">
          {kaarten.map(({ g, aantal, foto }) => (
            <Link key={g} href={`${prefix}?voor=${g}`} className="group block overflow-hidden rounded-3xl border border-moroww-rule bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={foto!}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="p-mw-4">
                <p className="text-h3 text-moroww-dark">{GEZELSCHAP_INGANG[g].kop[nl ? 'nl' : fr ? 'fr' : 'en']}</p>
                <p className="mt-1 text-body text-moroww-ink-2">{GEZELSCHAP_INGANG[g].zin[nl ? 'nl' : fr ? 'fr' : 'en']}</p>
                <p className="mt-mw-3 text-sm font-semibold text-moroww-dark underline-offset-4 group-hover:underline">
                  {nl ? `${aantal} huizen bekijken →` : fr ? `voir ${aantal} maisons →` : `see ${aantal} homes →`}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Drie stappen en de belofte over rust: laagdrempelig, en tegelijk een signaal. */
export function ZoBoekJe({ locale }: { locale: string }) {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const stappen = nl
    ? [
        { Icoon: CalendarCheck, kop: 'Kies je data', tekst: 'Je ziet meteen wat vrij is en wat het kost. Alles inbegrepen, geen servicekosten.' },
        { Icoon: Lock, kop: 'Betaal veilig', tekst: 'Met Bancontact, kaart of Apple Pay. Je verblijf staat meteen vast.' },
        { Icoon: Moon, kop: 'Kom aan en land', tekst: 'Het huis staat klaar. Wat je moet weten, krijg je voor je aankomst.' },
      ]
    : fr
      ? [
          { Icoon: CalendarCheck, kop: 'Choisissez vos dates', tekst: 'Vous voyez tout de suite ce qui est libre et ce que cela coûte. Tout est inclus, sans frais de service.' },
          { Icoon: Lock, kop: 'Payez en toute sécurité', tekst: 'Par Bancontact, carte ou Apple Pay. Votre séjour est confirmé immédiatement.' },
          { Icoon: Moon, kop: 'Arrivez et posez-vous', tekst: 'La maison est prête. Ce que vous devez savoir vous parvient avant votre arrivée.' },
        ]
      : [
        { Icoon: CalendarCheck, kop: 'Choose your dates', tekst: 'See right away what is free and what it costs. Everything included, no service fees.' },
        { Icoon: Lock, kop: 'Pay securely', tekst: 'With Bancontact, card or Apple Pay. Your stay is confirmed right away.' },
        { Icoon: Moon, kop: 'Arrive and land', tekst: 'The home is ready. What you need to know reaches you before you arrive.' },
      ]
  return (
    <section className="w-full px-6 md:px-12 mt-mw-10">
      <div className="mx-auto max-w-7xl rounded-[32px] border border-moroww-rule bg-white/70 p-mw-5 md:p-mw-8">
        <div className="grid grid-cols-1 gap-mw-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-h2 text-moroww-dark">{nl ? 'Zo eenvoudig boek je.' : fr ? 'Réserver est aussi simple que cela.' : 'Booking is this simple.'}</h2>
            <p className="mt-mw-3 text-body text-moroww-ink-2">
              {nl
                ? 'Rustige huizen voor wie rust zoekt. Elk huis persoonlijk bezocht, geen feesten, en reviews van echte gasten.'
                : fr ? 'Des maisons calmes pour ceux qui cherchent le calme. Chaque maison visitée en personne, pas de fêtes, et des avis de vrais voyageurs.' : 'Calm homes for those looking for calm. Every home visited in person, no parties, and reviews from real guests.'}
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-mw-5 sm:grid-cols-3 lg:col-span-8">
            {stappen.map(({ Icoon, kop, tekst }, i) => (
              <li key={kop}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-moroww-rule bg-white">
                  <Icoon className="h-5 w-5 text-moroww-label-tekst" strokeWidth={1.5} aria-hidden />
                </span>
                <p className="mt-mw-3 text-body font-semibold text-moroww-dark">
                  {i + 1}. {kop}
                </p>
                <p className="mt-1 text-body text-moroww-ink-2">{tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/** Filterknoppen op /collectie. */
export function MetWieFilter({ actief, locale }: { actief: Gezelschap | null; locale: string }) {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const pad = nl ? '/collectie' : fr ? '/fr/collection' : '/en/collection'
  const knop = (aan: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      aan ? 'border-moroww-dark bg-moroww-dark text-white' : 'border-moroww-rule bg-white text-moroww-dark hover:border-moroww-dark'
    }`
  return (
    <nav aria-label={nl ? 'met wie ga je' : fr ? 'avec qui partez-vous' : 'who are you going with'} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-moroww-ink-2">{nl ? 'met wie ga je?' : fr ? 'avec qui partez-vous ?' : 'who are you going with?'}</span>
      <Link href={pad} className={knop(!actief)}>
        {nl ? 'alle huizen' : fr ? 'toutes les maisons' : 'all homes'}
      </Link>
      {GEZELSCHAPPEN.map((g) => (
        <Link key={g} href={`${pad}?voor=${g}`} className={knop(actief === g)}>
          {GEZELSCHAP_NAAM[g][nl ? 'nl' : fr ? 'fr' : 'en']}
        </Link>
      ))}
    </nav>
  )
}
