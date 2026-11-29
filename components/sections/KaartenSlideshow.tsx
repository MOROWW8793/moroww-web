'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Slideshow van pandkaarten (homepage, nov 2026). De kaarten houden hun
// grote formaat, maar staan naast elkaar in één rij: twee in beeld op
// desktop met een stukje van de volgende, één op mobiel. Vegen, slepen op
// een trackpad of de pijlen brengen je verder. Zo blijft de homepage kort,
// ook met veel huizen.

export function KaartenSlideshow({
  children,
  labels,
}: {
  children: ReactNode
  labels: { vorige: string; volgende: string; huizen: string }
}) {
  const baan = useRef<HTMLDivElement>(null)
  const [begin, setBegin] = useState(true)
  const [einde, setEinde] = useState(false)
  const [voortgang, setVoortgang] = useState(0)

  const meet = useCallback(() => {
    const el = baan.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setBegin(el.scrollLeft <= 2)
    setEinde(el.scrollLeft >= max - 2)
    setVoortgang(max > 0 ? el.scrollLeft / max : 0)
  }, [])

  useEffect(() => {
    meet()
    window.addEventListener('resize', meet)
    return () => window.removeEventListener('resize', meet)
  }, [meet])

  // Eén stap = wat er in beeld staat, zodat je nooit een kaart overslaat.
  function stap(richting: 1 | -1) {
    const el = baan.current
    if (!el) return
    const rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: richting * el.clientWidth * 0.92, behavior: rustig ? 'auto' : 'smooth' })
  }

  const KNOP =
    'inline-flex h-12 w-12 items-center justify-center rounded-full border border-moroww-dark/25 text-moroww-dark transition-colors hover:bg-moroww-dark hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-moroww-dark'

  return (
    <section aria-roledescription="carousel" aria-label={labels.huizen}>
      <div
        ref={baan}
        onScroll={meet}
        tabIndex={0}
        className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden [&>*]:shrink-0 [&>*]:snap-start [&>*]:w-[84%] md:[&>*]:w-[calc(46%-1rem)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moroww-dark"
        style={{ scrollbarWidth: 'none' }}
      >
        {children}
      </div>

      <div className="mt-mw-5 flex items-center gap-mw-4">
        {/* Voortgang: waar je zit in de rij. */}
        <div className="relative h-px flex-1 bg-moroww-dark/15" aria-hidden>
          <div
            className="absolute inset-y-0 left-0 w-1/5 bg-moroww-dark transition-transform duration-150"
            style={{ transform: `translateX(${voortgang * 400}%)` }}
          />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => stap(-1)} disabled={begin} aria-label={labels.vorige} className={KNOP}>
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden />
          </button>
          <button type="button" onClick={() => stap(1)} disabled={einde} aria-label={labels.volgende} className={KNOP}>
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  )
}
