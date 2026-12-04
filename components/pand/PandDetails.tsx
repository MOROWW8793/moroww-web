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
      <section className="mt-mw-10">
        <h2 className="text-h2 text-moroww-dark">{labels.kamers}</h2>
        <ul className="mt-mw-4 grid grid-cols-1 sm:grid-cols-2 gap-mw-3 max-w-[58ch]">
          {d.kamers.map((k) => (
            <li key={k.naam.nl} className="border-t border-moroww-rule pt-mw-3">
              <p className="text-audit text-moroww-ink-2">{lw(k.naam, locale)}</p>
              <p className="mt-1 text-body text-moroww-dark">{k.bedden.map((b) => lw(b, locale)).join(', ')}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-mw-10">
        <h2 className="text-h2 text-moroww-dark">{labels.voorzieningen}</h2>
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
        <section className="mt-mw-10">
          <h2 className="text-h2 text-moroww-dark">{labels.ligging}</h2>
          <dl className="mt-mw-4 divide-y divide-moroww-rule border-t border-b border-moroww-rule max-w-[58ch]">
            {d.afstanden?.map((a) => (
              <div key={a.waar.nl} className="grid grid-cols-[minmax(0,14rem)_1fr] gap-mw-3 py-mw-3">
                <dt className="text-body text-moroww-dark">{lw(a.waar, locale)}</dt>
                <dd className="text-body text-moroww-ink-2">{lw(a.hoe, locale)}</dd>
              </div>
            ))}
            {d.parkeren && (
              <div className="grid grid-cols-[minmax(0,14rem)_1fr] gap-mw-3 py-mw-3">
                <dt className="text-body text-moroww-dark">{labels.parkeren}</dt>
                <dd className="text-body text-moroww-ink-2">{lw(d.parkeren, locale)}</dd>
              </div>
            )}
          </dl>
        </section>
      )}
    </>
  )
}
