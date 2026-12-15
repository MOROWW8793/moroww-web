import Link from 'next/link'
import { CalendarClock, ListChecks, RotateCcw, Receipt, ShieldCheck } from 'lucide-react'
import type { Woning } from '@/lib/woningen'
import type { Annulering } from '@/lib/boekingsvoorwaarden'
import { goedOmTeWeten, type Blok, type Boekwijze } from '@/lib/goedOmTeWeten'

const ICOON: Record<Blok['sleutel'], typeof CalendarClock> = {
  aankomst: CalendarClock,
  regels: ListChecks,
  annuleren: RotateCcw,
  prijs: Receipt,
  veiligheid: ShieldCheck,
}

// "Goed om te weten": wat een gast moet weten voor hij boekt. Rustig, zonder
// kaders: korte kolommen zoals op de grote boekingssites, met wie verhuurt en
// het registratienummer als één regel eronder. Lokaal ook wat nog ontbreekt.
export function GoedOmTeWeten({
  woning,
  wijze,
  locale,
  annulering,
}: {
  woning: Woning
  wijze: Boekwijze
  locale: string
  /** Regeling van een labelhuis via moroww, live uit Hostaway. */
  annulering: Annulering | null
}) {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const { blokken, verhuur, ontbrekend } = goedOmTeWeten(woning, wijze, locale, annulering)
  const lokaal = process.env.NODE_ENV !== 'production'

  return (
    <section id="goed-om-te-weten" className="mt-mw-8 border-t border-moroww-rule pt-mw-8 scroll-mt-24">
      <h2 className="text-h3 text-moroww-dark">{nl ? 'goed om te weten' : fr ? 'bon à savoir' : 'good to know'}</h2>

      <div className="mt-mw-5 grid grid-cols-1 gap-x-mw-6 gap-y-mw-6 sm:grid-cols-2">
        {blokken.map((b) => {
          const Icoon = ICOON[b.sleutel]
          return (
            <div key={b.sleutel}>
              <Icoon className="h-5 w-5 text-moroww-label-tekst" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-mw-2 text-body font-semibold text-moroww-dark">{b.titel}</h3>
              <ul className="mt-1.5 space-y-1 text-sm leading-relaxed text-moroww-ink-2">
                {b.regels.slice(0, 4).map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              {b.link && (
                <Link
                  href={nl ? b.link.href : fr ? (b.link.href === '/voorwaarden' ? '/fr/conditions' : '/fr/conditions-de-reservation') : b.link.href === '/voorwaarden' ? '/en/terms' : '/en/booking-terms'}
                  className="mt-mw-2 inline-block text-sm text-moroww-dark underline underline-offset-4 decoration-moroww-label hover:decoration-moroww-dark"
                >
                  {b.link.tekst}
                </Link>
              )}
            </div>
          )
        })}
      </div>

      {verhuur.length > 0 && (
        <p className="mt-mw-6 text-xs leading-relaxed text-moroww-ink-2">{verhuur.join(' · ')}</p>
      )}

      {lokaal && ontbrekend.length > 0 && (
        <details className="mt-mw-4 text-xs text-moroww-ink-2">
          <summary className="cursor-pointer select-none">nog in te vullen ({ontbrekend.length}) · enkel lokaal zichtbaar</summary>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {ontbrekend.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
