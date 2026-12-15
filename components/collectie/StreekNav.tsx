import { Link } from '@/i18n/navigation'
import type { Locale } from '@/lib/woningen'

type Actief = 'alles' | 'the shore' | 'the fields'

// Glazen pil over de hero van /collectie, /the-shore en /the-fields.
export function StreekNav({ actief, locale }: { actief: Actief; locale: Locale }) {
  const isNl = locale === 'nl'
  const isFr = locale === 'fr'
  const pil = 'inline-flex items-center min-h-[44px] whitespace-nowrap rounded-full px-4 sm:px-mw-4 text-[0.9375rem] transition-colors'
  const items: { key: Actief; href: '/collectie' | '/the-shore' | '/the-fields'; label: string }[] = [
    { key: 'alles', href: '/collectie', label: isNl ? 'alles' : isFr ? 'tout' : 'all' },
    { key: 'the shore', href: '/the-shore', label: 'the shore' },
    { key: 'the fields', href: '/the-fields', label: 'the fields' },
  ]
  return (
    <div className="mt-mw-5 flex flex-wrap items-center gap-3">
      <nav
        aria-label={isNl ? 'streken' : isFr ? 'régions' : 'regions'}
        className="inline-flex items-center gap-1 rounded-full p-1.5 bg-white/[0.12] backdrop-blur-xl backdrop-saturate-150 border border-white/25 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]"
      >
        {items.map((it) =>
          it.key === actief ? (
            <span key={it.key} className={`${pil} bg-white text-moroww-dark`} aria-current="page">{it.label}</span>
          ) : (
            <Link key={it.key} href={it.href} className={`${pil} text-white hover:bg-white/15`}>{it.label}</Link>
          ),
        )}
      </nav>
      <Link href="/boeken" className={`${pil} bg-moroww-orange text-moroww-dark font-semibold hover:bg-white`}>{isNl ? 'zoek op data' : isFr ? 'chercher par date' : 'search by date'}</Link>
    </div>
  )
}
