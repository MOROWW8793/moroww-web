import { BedDouble, MapPin, Car } from 'lucide-react'
import { lw, type Locale } from '@/lib/woningen'
import { pandDetails, voorzieningenPerGroep } from '@/lib/pandDetails'

type Labels = { kamers: string; voorzieningen: string; ligging: string; parkeren: string }

// Kamers en bedden, voorzieningen en ligging. Rendert niets voor een huis
// zonder gedocumenteerde details (labelhuizen, Sophora).
export function PandDetails({ id, locale, labels }: { id: string; locale: Locale; labels: Labels }) {
  const d = pandDetails(id)
  if (!d) return null
  const groepen = voorzieningenPerGroep(d.voorzieningen)

  return (
    <>
      {/* Waar je slaapt: een kaart per kamer, zoals de boekingssites. */}
      <section className="mt-mw-8 border-t border-moroww-rule pt-mw-8">
        <h2 className="text-h3 text-moroww-dark">{labels.kamers}</h2>
        <ul className="mt-mw-4 grid grid-cols-2 gap-mw-3 sm:grid-cols-3">
          {d.kamers.map((k) => (
            <li key={k.naam.nl} className="rounded-2xl border border-moroww-rule bg-white p-mw-4">
              <BedDouble className="h-6 w-6 text-moroww-label-tekst" strokeWidth={1.5} aria-hidden />
              <p className="mt-mw-3 text-body font-semibold text-moroww-dark">{lw(k.naam, locale)}</p>
              <p className="mt-1 text-sm text-moroww-ink-2">{k.bedden.map((b) => lw(b, locale)).join(', ')}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-mw-8 border-t border-moroww-rule pt-mw-8">
        <h2 className="text-h3 text-moroww-dark">{labels.voorzieningen}</h2>
        <div className="mt-mw-4 grid grid-cols-1 sm:grid-cols-2 gap-x-mw-5 gap-y-mw-5 max-w-[58ch]">
          {groepen.map((g) => (
            <div key={g.groep.nl} className="border-t border-moroww-rule pt-mw-3">
              <h3 className="text-audit text-moroww-ink-2">{lw(g.groep, locale)}</h3>
              <ul className="mt-2 space-y-1.5 text-body text-moroww-dark">
                {g.items.map((i) => (
                  <li key={i.nl}>{lw(i, locale)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {(d.afstanden || d.parkeren) && (
        <section className="mt-mw-8 border-t border-moroww-rule pt-mw-8">
          <h2 className="text-h3 text-moroww-dark">{labels.ligging}</h2>
          {/* Afstanden in tijd: wat de gast wil weten voor hij boekt. */}
          <ul className="mt-mw-4 grid grid-cols-1 gap-x-mw-5 gap-y-mw-3 sm:grid-cols-2">
            {d.afstanden?.map((a) => (
              <li key={a.waar.nl} className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-moroww-label-tekst" strokeWidth={1.5} aria-hidden />
                <span>
                  <span className="block text-body text-moroww-dark">{lw(a.waar, locale)}</span>
                  <span className="block text-sm text-moroww-ink-2">{lw(a.hoe, locale)}</span>
                </span>
              </li>
            ))}
            {d.parkeren && (
              <li className="flex items-start gap-3 sm:col-span-2">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-moroww-label-tekst" strokeWidth={1.5} aria-hidden />
                <span>
                  <span className="block text-body text-moroww-dark">{labels.parkeren}</span>
                  <span className="block text-sm text-moroww-ink-2">{lw(d.parkeren, locale)}</span>
                </span>
              </li>
            )}
          </ul>
        </section>
      )}
    </>
  )
}
