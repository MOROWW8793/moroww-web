import { getTranslations } from 'next-intl/server'
import { type Locale, type Woning, sortForCollectie } from '@/lib/woningen'
import { PandKaart } from '@/components/PandKaart'
import { labelPlaats, type LabelWoning } from '@/lib/labelWoningen'
import { Link } from '@/i18n/navigation'
import { isNieuw } from '@/lib/nieuw'

/**
 * Rendert een raster van pandkaarten zonder filter-tabs. Gebruikt op
 * /the-shore, /the-fields en overal waar we een subset panden willen
 * tonen. De filter-versie zit in CollectieStatisch. Sortering
 * (nieuw → shore → fields → prijs oplopend) gebeurt hier zodat elke caller
 * automatisch dezelfde volgorde krijgt.
 */
export async function WoningKaarten({
  woningen: items,
  labelWoningen = [],
  locale,
  plekVoorEigenaar = false,
  vasteVolgorde = false,
}: {
  woningen: Woning[]
  locale: Locale
  /** Labelhuizen die de eigenaar zelf verhuurt; komen na de eigen collectie. */
  labelWoningen?: LabelWoning[]
  /** Toont na de huizen een lege kaart "jouw huis hier?" die naar de eigenaarspagina leidt. */
  plekVoorEigenaar?: boolean
  /** Toon de huizen in de volgorde waarin ze binnenkomen, zonder te sorteren.
   *  Voor de selectie op de homepage. */
  vasteVolgorde?: boolean
}) {
  const t = await getTranslations('collectie')
  const vanaf = t('from')
  const perNacht = t('per_night')
  const gastenLabel = t('guests')
  const bedroomsLabel = t('bedrooms')

  const sorted = vasteVolgorde ? items : sortForCollectie(items)

  const kaarten = (
    <>
      {sorted.map((w, i) => {
        // Vaste volgorde: m² · X slk. · X gasten · vanaf €X / nacht.
        // Collectie zit al in de sortering (shore vóór fields) en in de
        // pagina-context; niet ook nog eens op de kaart.
        const auditItems = [
          w.soort === 'b&b' ? 'b&b' : '',
          w.oppervlakte ?? '',
          w.slaapkamers ? `${w.slaapkamers} ${bedroomsLabel}` : '',
          w.maxGasten ? `${w.maxGasten} ${gastenLabel}` : '',
          w.prijs ? `${vanaf} €${w.prijs} ${perNacht}` : '',
        ]
        return (
          <PandKaart
            key={w.id}
            href={{ pathname: '/collectie/[id]', params: { id: w.id } }}
            beeld={w.heroFoto}
            beeldAlt={w.naam}
            titel={w.naam}
            plaats={w.locatie}
            auditItems={auditItems}
            label={w.nieuw ? t('new_label') : undefined}
            // Eerste rij (2 kaarten op desktop, 1 op mobiel — we prioriteren
            // de eerste twee) laadt eager, zonder lazy-fade of vertraging.
            priority={i < 2}
          />
        )
      })}
      {labelWoningen.map((w) => (
        <PandKaart
          key={w.id}
          href={{ pathname: '/collectie/[id]', params: { id: w.id } }}
          beeld={w.heroFoto}
          beeldAlt={w.naam}
          titel={w.naam}
          plaats={labelPlaats(w, locale)}
          auditItems={[
            w.soort === 'b&b' ? 'b&b' : '',
            w.oppervlakte ?? '',
            w.soort !== 'b&b' && w.slaapkamers ? `${w.slaapkamers} ${bedroomsLabel}` : '',
            w.soort === 'b&b'
              ? (w.maxGasten ? (locale === 'en' ? `rooms for ${w.maxGasten}` : locale === 'fr' ? `chambres pour ${w.maxGasten}` : `kamers voor ${w.maxGasten}`) : '')
              : (w.maxGasten ? `${w.maxGasten} ${gastenLabel}` : ''),
            w.prijs ? `${vanaf} €${w.prijs} ${perNacht}` : '',
          ]}
          label={isNieuw(w.opgenomen) ? t('new_label') : w.gekeurd ? (locale === 'en' ? `moroww label ${w.gekeurd}` : locale === 'fr' ? `label moroww ${w.gekeurd}` : `moroww-label ${w.gekeurd}`) : locale === 'fr' ? 'label moroww' : 'moroww-label'}
        />
      ))}
      {plekVoorEigenaar && (
        // Kaart voor eigenaars: zelfde maat als een huis, zodat het raster rustig blijft.
        <Link
          href="/voor-eigenaars"
          className="group block"
        >
          <div className="relative aspect-[4/3] flex flex-col items-center justify-center gap-mw-3 rounded-3xl border-2 border-dashed border-moroww-dark/20 group-hover:border-moroww-orange transition-colors duration-300 text-center px-mw-6">
            <svg aria-hidden viewBox="0 0 64 40" className="w-16 h-auto text-moroww-orange opacity-80 group-hover:opacity-100 transition-opacity motion-reduce:transition-none">
              <g fill="currentColor">
                <ellipse cx="32" cy="12" rx="5" ry="11" />
                <ellipse cx="32" cy="12" rx="5" ry="11" transform="rotate(-38 32 30)" />
                <ellipse cx="32" cy="12" rx="5" ry="11" transform="rotate(38 32 30)" />
                <ellipse cx="32" cy="12" rx="4.5" ry="10" transform="rotate(-76 32 30)" />
                <ellipse cx="32" cy="12" rx="4.5" ry="10" transform="rotate(76 32 30)" />
              </g>
            </svg>
            <p className="text-h3 text-moroww-dark">
              {locale === 'en' ? 'your home here?' : locale === 'fr' ? 'votre maison ici ?' : 'jouw huis hier?'}
            </p>
            <p className="text-body text-moroww-ink-2 max-w-[30ch]">
              {locale === 'en'
                ? 'Do you rent out a home yourself? See what moroww does for owners.'
                : locale === 'fr'
                  ? 'Vous louez vous-même une maison ? Découvrez ce que moroww fait pour les propriétaires.'
                  : 'Verhuur je zelf een huis? Bekijk wat moroww voor eigenaars doet.'}
            </p>
          </div>
          <div className="mt-mw-4">
            <h3 className="text-h3 text-moroww-dark">{locale === 'en' ? 'for owners' : locale === 'fr' ? 'pour les propriétaires' : 'voor eigenaars'}</h3>
            <p className="mt-1 text-body text-moroww-ink-2 underline underline-offset-4 decoration-moroww-label group-hover:decoration-moroww-dark">
              {locale === 'en' ? 'what moroww does for owners' : locale === 'fr' ? 'ce que moroww fait pour les propriétaires' : 'wat moroww voor eigenaars doet'}
            </p>
          </div>
        </Link>
      )}
    </>
  )

  return <div className="grid grid-cols-1 gap-x-6 gap-y-mw-6 md:grid-cols-2 lg:grid-cols-3">{kaarten}</div>
}
