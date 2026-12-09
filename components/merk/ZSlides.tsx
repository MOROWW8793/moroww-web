'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface ZSlide {
  tab: string;
  kleur: string;
  merk: ReactNode;
  titel: string;
  tekst: string;
  punten: string[];
  href: string;
  knop: string;
  foto: string;
  alt: string;
}

// Eén tak tegelijk, als hoofdstuk in een magazine: tabs bovenaan, groot beeld,
// tekst ernaast. Pijlen en vegen op mobiel.
export function ZSlides({ slides }: { slides: ZSlide[] }) {
  const [n, setN] = useState(0);
  const start = useRef<number | null>(null);
  const ga = (i: number) => setN((i + slides.length) % slides.length);
  const s = slides[n];

  return (
    <div
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (start.current === null) return;
        const d = e.changedTouches[0].clientX - start.current;
        if (Math.abs(d) > 40) ga(d < 0 ? n + 1 : n - 1);
        start.current = null;
      }}
    >
      <div role="tablist" className="flex flex-wrap gap-x-6 gap-y-2">
        {slides.map((x, i) => (
          <button
            key={x.tab}
            type="button"
            role="tab"
            aria-selected={i === n}
            onClick={() => ga(i)}
            className={`flex items-center gap-2 border-b-2 pb-1.5 text-[17px] transition-colors ${i === n ? 'text-[#1A1A1A]' : 'border-transparent text-[#5F5148] hover:text-[#1A1A1A]'}`}
            style={i === n ? { borderColor: x.kleur } : undefined}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: x.kleur }} aria-hidden />
            {x.tab}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div key={`f${n}`} className="relative aspect-[4/3] overflow-hidden rounded-[28px] md:col-span-7 animate-[mw-fade_500ms_ease-out] motion-reduce:animate-none">
          <Image src={s.foto} alt={s.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
        </div>
        <div key={`t${n}`} className="flex flex-col gap-4 md:col-span-5 animate-[mw-fade_500ms_ease-out] motion-reduce:animate-none">
          <span className="flex min-h-[32px] items-center">{s.merk}</span>
          <h3 className="m-0 text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.025em]">{s.titel}</h3>
          <p className="z-tekst">{s.tekst}</p>
          <ul className="m-0 list-none border-t border-[rgba(26,26,26,.1)] p-0">
            {s.punten.map((p) => (
              <li key={p} className="border-b border-[rgba(26,26,26,.1)] py-2.5 text-[15px]">{p}</li>
            ))}
          </ul>
          <div className="mt-2 flex flex-wrap items-center gap-6">
            <Link href={s.href} className="z-link">{s.knop} →</Link>
            <span className="ml-auto flex gap-2">
              <button type="button" onClick={() => ga(n - 1)} aria-label="vorige" className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(26,26,26,.12)] bg-white/70 hover:bg-white">
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button type="button" onClick={() => ga(n + 1)} aria-label="volgende" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1A1A1A] text-white hover:bg-[#1A1A1A]/85">
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
