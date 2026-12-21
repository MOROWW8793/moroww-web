'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import type { KalenderDag } from '@/lib/boeking'

// Zoeken op data en gasten over de hele collectie (homepage, nov 2026).
// Leest per boekbare woning de kalender via /api/boeking/kalender en past
// dezelfde regels toe als BoekWidget: elke nacht vrij, aankomst toegestaan,
// vertrek toegestaan, minimumduur van de aankomstdag gehaald. Vrije huizen
// linken rechtstreeks naar de checkout met de gekozen data.

export type ZoekWoning = {
  id: string
  naam: string
  locatie: string
  stad: string
  collectie: 'the shore' | 'the fields'
  maxGasten: number
  prijs?: number
  foto: string
  /** Pas in de collectie: label 'nieuw' op de foto. */
  nieuw?: boolean
  boekbaar: boolean
  /** Labelhuis: de gast boekt op de website van de eigenaar, in een nieuw tabblad. */
  externUrl?: string
  /** Op aanvraag: geen checkout, de gast stuurt een aanvraag op de pandpagina. */
  opAanvraag?: boolean
}

const COPY = {
  nl: {
    nieuw: 'nieuw',
    streek: 'waar', alles: 'de hele collectie', aankomst: 'aankomst', vertrek: 'vertrek', gasten: 'gasten',
    zoek: 'bekijk beschikbaarheid', zoeken: 'even kijken…',
    vrij: (n: number, t: number) => `${n} van ${t} huizen vrij op die data`,
    teKort: (n: number, min: number) => (n === 1 ? `1 huis is vrij, maar vraagt een verblijf van minstens ${min} nachten.` : `${n} huizen zijn vrij, maar vragen een langer verblijf (minstens ${min} nachten).`),
    geen: 'Op die data is er geen huis vrij dat bij je gezelschap past. Probeer een paar dagen vroeger of later.',
    nachten: (n: number) => (n === 1 ? '1 nacht' : `${n} nachten`),
    vanaf: 'vanaf', perNacht: '/ nacht', boek: 'boek dit huis', vraagAan: 'vraag dit huis aan', opAanvraag: 'beschikbaarheid op aanvraag', bekijk: 'bekijk de data',
    onbekend: 'kalender even niet beschikbaar',
    fout: 'Kies een aankomst- en vertrekdag.',
    allesLink: 'of bekijk de hele collectie →',
    label: 'boeking en voorwaarden bij de eigenaar',
    boekExtern: 'boek bij de eigenaar ↗',
    kiesData: 'Kies je data: dan zie je welke huizen vrij zijn.',
    passen: (n: number) => (n === 1 ? '1 huis past bij je gezelschap' : `${n} huizen passen bij je gezelschap`),
    gastenMax: (n: number) => `tot ${n} gasten`,
    bekijkHuis: 'bekijk het huis',
    vrijKort: 'vrij', opAanvraagKort: 'op aanvraag', bijEigenaar: 'boeken bij de eigenaar',
  },
  en: {
    nieuw: 'new',
    streek: 'where', alles: 'the whole collection', aankomst: 'arrival', vertrek: 'departure', gasten: 'guests',
    zoek: 'check availability', zoeken: 'checking…',
    vrij: (n: number, t: number) => `${n} of ${t} homes available on those dates`,
    teKort: (n: number, min: number) => (n === 1 ? `1 home is free, but asks for a stay of at least ${min} nights.` : `${n} homes are free, but ask for a longer stay (at least ${min} nights).`),
    geen: 'No home that fits your party is free on those dates. Try a few days earlier or later.',
    nachten: (n: number) => (n === 1 ? '1 night' : `${n} nights`),
    vanaf: 'from', perNacht: '/ night', boek: 'book this home', vraagAan: 'request this home', opAanvraag: 'availability on request', bekijk: 'see the dates',
    onbekend: 'calendar briefly unavailable',
    fout: 'Choose an arrival and a departure date.',
    allesLink: 'or see the whole collection →',
    label: 'booking and terms with the owner',
    boekExtern: 'book with the owner ↗',
    kiesData: 'Choose your dates to see which homes are free.',
    passen: (n: number) => (n === 1 ? '1 home fits your party' : `${n} homes fit your party`),
    gastenMax: (n: number) => `up to ${n} guests`,
    bekijkHuis: 'see the home',
    vrijKort: 'available', opAanvraagKort: 'on request', bijEigenaar: 'book with the owner',
  },
  fr: {
    nieuw: 'nouveau',
    streek: 'où', alles: 'toute la collection', aankomst: 'arrivée', vertrek: 'départ', gasten: 'voyageurs',
    zoek: 'voir les disponibilités', zoeken: 'un instant…',
    vrij: (n: number, t: number) => `${n} maisons sur ${t} libres à ces dates`,
    teKort: (n: number, min: number) => (n === 1 ? `1 maison est libre, mais demande un séjour d'au moins ${min} nuits.` : `${n} maisons sont libres, mais demandent un séjour plus long (au moins ${min} nuits).`),
    geen: 'Aucune maison adaptée à votre groupe n\'est libre à ces dates. Essayez quelques jours plus tôt ou plus tard.',
    nachten: (n: number) => (n === 1 ? '1 nuit' : `${n} nuits`),
    vanaf: 'à partir de', perNacht: '/ nuit', boek: 'réserver cette maison', vraagAan: 'demander cette maison', opAanvraag: 'disponibilité sur demande', bekijk: 'voir les dates',
    onbekend: 'calendrier momentanément indisponible',
    fout: 'Choisissez une date d\'arrivée et de départ.',
    allesLink: 'ou voir toute la collection →',
    label: 'réservation et conditions auprès du propriétaire',
    boekExtern: 'réserver auprès du propriétaire ↗',
    kiesData: 'Choisissez vos dates : vous verrez quelles maisons sont libres.',
    passen: (n: number) => (n === 1 ? '1 maison convient à votre groupe' : `${n} maisons conviennent à votre groupe`),
    gastenMax: (n: number) => `jusqu'à ${n} voyageurs`,
    bekijkHuis: 'voir la maison',
    vrijKort: 'libre', opAanvraagKort: 'sur demande', bijEigenaar: 'réserver auprès du propriétaire',
  },
}

function plusDagen(iso: string, n: number) {
  const d = new Date(iso + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
function nachten(van: string, tot: string) {
  return Math.round((Date.parse(tot) - Date.parse(van)) / 86_400_000)
}
/** 'vrij', of het minimum aantal nachten als alle nachten vrij zijn maar het verblijf te kort is. */
function vrijOp(kal: Map<string, KalenderDag>, van: string, tot: string): boolean | { minNachten: number } {
  const a = kal.get(van)
  if (!a || !a.vrij || a.geenAankomst) return false
  if (kal.get(tot)?.geenVertrek) return false
  for (let x = van; x < tot; x = plusDagen(x, 1)) if (!kal.get(x)?.vrij) return false
  const min = a.minNachten || 1
  return nachten(van, tot) >= min ? true : { minNachten: min }
}

type Uitslag = { woning: ZoekWoning; status: 'vrij' | 'onbekend' }

const VELD = 'w-full bg-transparent border-0 rounded-none py-1.5 text-base text-moroww-dark focus:outline-none'
const LABEL = 'text-[0.8125rem] text-moroww-ink-2'
const KNOP = 'inline-flex items-center justify-center min-h-[48px] rounded-full px-mw-4 py-3 bg-moroww-orange text-moroww-dark text-[0.9375rem] font-semibold hover:bg-moroww-orange/85 transition-colors'
const LINK = 'inline-flex items-center min-h-[48px] py-3 text-[0.9375rem] text-moroww-dark underline underline-offset-[6px] decoration-moroww-label hover:decoration-moroww-dark'
const VAK = 'flex flex-col gap-0.5 rounded-2xl px-4 py-2.5 hover:bg-white/60 focus-within:bg-white/80 transition-colors'

export type ZoekBegin = { stad?: string; aankomst?: string; vertrek?: string; gasten?: number }

export function Beschikbaarheid({ woningen, locale, begin }: { woningen: ZoekWoning[]; locale: string; begin?: ZoekBegin }) {
  const c = locale === 'nl' ? COPY.nl : locale === 'fr' ? COPY.fr : COPY.en
  const vandaag = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const maxGasten = Math.max(2, ...woningen.map((w) => w.maxGasten))

  const [stad, setStad] = useState(begin?.stad ?? 'alles')
  const steden = Array.from(new Set(woningen.map((w) => w.stad))).sort()
  const [aankomst, setAankomst] = useState(begin?.aankomst ?? '')
  const [vertrek, setVertrek] = useState(begin?.vertrek ?? '')
  const [gasten, setGasten] = useState(begin?.gasten ?? 2)
  const [bezig, setBezig] = useState(false)
  const [melding, setMelding] = useState<string | null>(null)
  const [uitslag, setUitslag] = useState<{ lijst: Uitslag[]; totaal: number; teKort: number[] } | null>(null)
  const cache = useRef(new Map<string, Map<string, KalenderDag> | null>())

  async function kalender(id: string) {
    if (cache.current.has(id)) return cache.current.get(id)!
    try {
      const r = await fetch(`/api/boeking/kalender?woning=${encodeURIComponent(id)}`)
      if (!r.ok) throw new Error(String(r.status))
      const dagen: KalenderDag[] = await r.json()
      const m = new Map(dagen.map((d) => [d.datum, d]))
      cache.current.set(id, m)
      return m
    } catch {
      return null
    }
  }

  async function zoek(e?: React.FormEvent) {
    e?.preventDefault()
    setMelding(null)
    if (!aankomst || !vertrek || vertrek <= aankomst) {
      setMelding(c.fout)
      return
    }
    setBezig(true)
    const kandidaten = woningen.filter(
      (w) => w.boekbaar && w.maxGasten >= gasten && (stad === 'alles' || w.stad === stad),
    )
    const lijst: Uitslag[] = []
    // Minimumnachten van de huizen die vrij zijn maar een langer verblijf vragen.
    const teKort: number[] = []
    await Promise.all(
      kandidaten.map(async (w) => {
        const kal = await kalender(w.id)
        if (kal === null) return void lijst.push({ woning: w, status: 'onbekend' })
        const vrij = vrijOp(kal, aankomst, vertrek)
        if (vrij === true) lijst.push({ woning: w, status: 'vrij' })
        else if (vrij) teKort.push(vrij.minNachten)
      }),
    )
    const volgorde = new Map(woningen.map((w, i) => [w.id, i]))
    lijst.sort((a, b) => (a.status === b.status ? volgorde.get(a.woning.id)! - volgorde.get(b.woning.id)! : a.status === 'vrij' ? -1 : 1))
    setUitslag({ lijst, totaal: kandidaten.length, teKort })
    setBezig(false)
  }

  // Komt de bezoeker van de zoekbalk op de home, zoek dan meteen.
  const autoGezocht = useRef(false)
  useEffect(() => {
    if (autoGezocht.current) return
    if (begin?.aankomst && begin?.vertrek && begin.vertrek > begin.aankomst) {
      autoGezocht.current = true
      void zoek()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const n = aankomst && vertrek && vertrek > aankomst ? nachten(aankomst, vertrek) : 0
  const vrijeAantal = uitslag?.lijst.filter((u) => u.status === 'vrij' && !u.woning.opAanvraag).length ?? 0

  // Voor er gezocht is: de huizen die bij het gezelschap en de streek passen.
  const passend = woningen.filter((w) => w.maxGasten >= gasten && (stad === 'alles' || w.stad === stad))

  // Eén kaart, zoals in de collectie: de hele kaart is de link. Na het zoeken
  // komt er enkel een rustige regel bij met wat er op die data kan.
  type Doel = { pathname: '/collectie/[id]'; params: { id: string } } | { pathname: '/collectie/[id]/boeken'; params: { id: string }; query: Record<string, string> }
  const kaart = (w: ZoekWoning, doel: Doel | null, extern: string | null, regel?: { tekst: string; vrij: boolean }) => {
    const binnen = (
      <>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image src={w.foto} alt={w.naam} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          {w.nieuw && (
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-audit text-moroww-dark shadow-sm backdrop-blur">
              {c.nieuw}
            </span>
          )}
        </div>
        <p className="mt-mw-3 text-h3 text-moroww-dark">{w.naam}</p>
        <p className="text-[0.9375rem] text-moroww-ink-2">
          {w.locatie} · {c.gastenMax(w.maxGasten)}
          {w.prijs ? ` · ${c.vanaf} €${w.prijs} ${c.perNacht}` : ''}
        </p>
        {regel && (
          <p className="mt-1 flex items-center gap-2 text-[0.9375rem] text-moroww-dark">
            <span aria-hidden className={`h-2 w-2 rounded-full ${regel.vrij ? 'bg-moroww-label' : 'bg-moroww-dark/25'}`} />
            {regel.tekst}
          </p>
        )}
      </>
    )
    return (
      <li key={w.id} className="group">
        {extern ? (
          <a href={extern} target="_blank" rel="noopener" className="block">{binnen}</a>
        ) : (
          <Link href={doel ?? { pathname: '/collectie/[id]', params: { id: w.id } }} className="block">{binnen}</Link>
        )}
      </li>
    )
  }

  return (
    <div>
      <form onSubmit={zoek} className="grid grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.7fr_auto] items-center gap-1 rounded-[28px] lg:rounded-full border border-white/70 bg-white/70 p-2 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)] backdrop-blur-xl">
        <label className={`col-span-2 lg:col-span-1 ${VAK}`}>
          <span className={LABEL}>{c.streek}</span>
          <select value={stad} onChange={(e) => setStad(e.target.value)} className={VELD}>
            <option value="alles">{c.alles}</option>
            {steden.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className={VAK}>
          <span className={LABEL}>{c.aankomst}</span>
          <input
            type="date"
            min={vandaag}
            value={aankomst}
            onChange={(e) => {
              setAankomst(e.target.value)
              if (vertrek && vertrek <= e.target.value) setVertrek('')
            }}
            className={VELD}
            required
          />
        </label>
        <label className={VAK}>
          <span className={LABEL}>{c.vertrek}</span>
          <input
            type="date"
            min={aankomst ? plusDagen(aankomst, 1) : plusDagen(vandaag, 1)}
            value={vertrek}
            onChange={(e) => setVertrek(e.target.value)}
            className={VELD}
            required
          />
        </label>
        <label className={`col-span-2 lg:col-span-1 ${VAK}`}>
          <span className={LABEL}>{c.gasten}</span>
          <select value={gasten} onChange={(e) => setGasten(Number(e.target.value))} className={VELD}>
            {Array.from({ length: maxGasten }, (_, i) => i + 1).map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>
        <button type="submit" disabled={bezig} className={`col-span-2 lg:col-span-1 ${KNOP} px-mw-5 disabled:opacity-60`}>
          {bezig ? c.zoeken : c.zoek}
        </button>
      </form>

      {melding && <p className="mt-mw-3 text-body text-moroww-dark" role="alert">{melding}</p>}

      <div aria-live="polite" className="mt-mw-8">
        {uitslag ? (
          <>
            <p className="text-body text-moroww-ink-2">
              {vrijeAantal > 0 ? c.vrij(vrijeAantal, uitslag.totaal) : ''}
            </p>
            {uitslag.teKort.length > 0 && (
              <p className="mt-mw-2 text-body text-moroww-dark">{c.teKort(uitslag.teKort.length, Math.min(...uitslag.teKort))}</p>
            )}
            {uitslag.lijst.length === 0 ? (
              <p className="mt-mw-3 text-body-lg text-moroww-dark max-w-[52ch]">{c.geen}</p>
            ) : (
              <ul className="mt-mw-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-mw-5 gap-y-mw-6">
                {uitslag.lijst.map(({ woning: w, status }) => {
                  const pand = { pathname: '/collectie/[id]' as const, params: { id: w.id } }
                  if (status !== 'vrij') return kaart(w, pand, null, { tekst: c.onbekend, vrij: false })
                  if (w.externUrl) return kaart(w, null, w.externUrl, { tekst: `${c.vrijKort} · ${c.nachten(n)} · ${c.bijEigenaar}`, vrij: true })
                  if (w.opAanvraag) return kaart(w, pand, null, { tekst: `${c.vrijKort} · ${c.nachten(n)} · ${c.opAanvraagKort}`, vrij: true })
                  return kaart(
                    w,
                    { pathname: '/collectie/[id]/boeken', params: { id: w.id }, query: { aankomst, vertrek, gasten: String(gasten) } },
                    null,
                    { tekst: `${c.vrijKort} · ${c.nachten(n)}`, vrij: true },
                  )
                })}
              </ul>
            )}
          </>
        ) : (
          <>
            <p className="text-body text-moroww-ink-2">
              {c.passen(passend.length)}. {c.kiesData}
            </p>
            <ul className="mt-mw-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-mw-5 gap-y-mw-6">
              {passend.map((w) => kaart(w, null, null))}
            </ul>
          </>
        )}
        <p className="mt-mw-8">
          <Link href="/collectie" className={LINK}>{c.allesLink}</Link>
        </p>
      </div>
    </div>
  )
}
