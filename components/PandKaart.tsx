// De pandkaart voor de collectiepagina's.
//
// Bouwspec sectie 4: beeld 4:5, geen kaart eromheen, geen witte achtergrond,
// geen schaduw. Titel in type-h3, plaatsnaam eronder in type-body kleur
// ink-2. Daaronder een auditlijn (quiet) met de echte velden. Geen tags,
// geen prijs, geen knop — de hele kaart is de link.
//
// Hover: beeld schaalt 1.03 over 700ms, verder niets.
//
// Alleen velden die er zijn worden getoond. Geen placeholder-tekst.

import type { ComponentProps } from 'react'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { AuditLijn } from '@/components/AuditLijn'

// next-intl's typed Link vertaalt het pandpad naar de juiste locale-URL.
// Callers geven het canonieke pattern: { pathname: '/collectie/[id]',
// params: { id } }. Zonder deze typering vervalt de kaart op
// /en/collection terug naar /collectie/[id] (NL) — dat was de oorzaak
// dat elke EN-pand-URL nul interne inkomende links had.
type LinkHref = ComponentProps<typeof Link>['href']

interface Props {
  href: LinkHref
  beeld: string
  beeldAlt: string
  titel: string
  plaats: string
  /** Reeds geformatteerde meta-items, in gewenste volgorde. Lege waarden
   *  worden hier eruit gefilterd zodat de AuditLijn geen crash krijgt en
   *  er geen placeholder verschijnt. */
  auditItems: string[]
  /** Above-the-fold kaarten (eerste rij op home en /collectie) zetten dit
   *  op true zodat next/image de foto eager laadt en er geen fade-in of
   *  vertraging is bij het eerste zichtbare beeld. */
  priority?: boolean
  /** Kort label linksboven op het beeld, bv. 'nieuw'. */
  label?: string
  /** Labelhuizen die de eigenaar zelf verhuurt: de kaart linkt rechtstreeks
   *  naar de eigen boekingswebsite, in een nieuw tabblad. */
  externeHref?: string
  /** Kleinere kaart voor het dichte raster op de homepage (tot vier naast elkaar). */
  dicht?: boolean
}

export function PandKaart({ href, beeld, beeldAlt, titel, plaats, auditItems, priority, label, externeHref, dicht }: Props) {
  const items = auditItems.filter((it) => typeof it === 'string' && it.trim() !== '')

  const inhoud = (
    <>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={beeld}
          alt={beeldAlt}
          fill
          className="object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 motion-reduce:transition-none"
          sizes={dicht ? '(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw' : '(max-width: 768px) 100vw, 50vw'}
          priority={priority}
        />
        {label && (
          <span className="absolute left-3 top-3 bg-white px-2 py-1 text-audit text-moroww-dark" style={{ borderRadius: 2 }}>
            {label}
          </span>
        )}
      </div>
      <div className={dicht ? 'mt-mw-3' : 'mt-mw-4'}>
        <h3 className={`${dicht ? 'text-[1.0625rem] font-semibold leading-snug md:text-h3' : 'text-h3'} text-moroww-dark underline-offset-4 decoration-1 group-hover:underline`}>{titel}</h3>
        <p className={`mt-1 ${dicht ? 'text-[0.9375rem] md:text-body' : 'text-body'} text-moroww-ink-2`}>{plaats}</p>
      </div>
      {items.length > 0 && (
        <div className={dicht ? 'mt-mw-3' : 'mt-mw-4'}>
          <AuditLijn density="quiet" items={items} />
        </div>
      )}
    </>
  )

  if (externeHref) {
    return (
      <a
        href={externeHref}
        target="_blank"
        rel="noopener"
        aria-label={`boek ${titel} op de website van de eigenaar`}
        className="group block"
      >
        {inhoud}
      </a>
    )
  }

  return (
    <Link
      href={href}
      aria-label={`bekijk ${titel}`}
      className="group block"
    >
      {inhoud}
    </Link>
  )
}

/** Formatteert een ISO-datum (of jaar-maand) naar 'MM.YYYY'.
 *  Ongeldige input geeft null zodat de aanroeper het item kan weglaten. */
export function formatAuditMaand(iso: string | undefined | null): string | null {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  return `${mm}.${d.getFullYear()}`
}
