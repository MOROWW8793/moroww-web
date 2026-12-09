"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FotoKnop } from "./WoningGalerij";

export interface Slide {
  label: string;
  kop: string;
  tekst: string;
  index: number;
}

// Een verblijf als slideshow: één moment tegelijk, groot beeld en tekst ernaast.
// De momenten staan als tabs bovenaan, zoals hoofdstukken in een magazine.
// Pijlen, toetsenbord en vegen op mobiel.
export function ErvaringSlides({ slides, labels }: { slides: Slide[]; labels: { vorige: string; volgende: string } }) {
  const [n, setN] = useState(0);
  const start = useRef<number | null>(null);
  const ga = (i: number) => setN((i + slides.length) % slides.length);

  useEffect(() => setN(0), [slides.length]);

  const s = slides[n];
  if (!s) return null;

  return (
    <div
      className="mt-mw-5"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") ga(n - 1);
        if (e.key === "ArrowRight") ga(n + 1);
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (start.current === null) return;
        const d = e.changedTouches[0].clientX - start.current;
        if (Math.abs(d) > 40) ga(d < 0 ? n + 1 : n - 1);
        start.current = null;
      }}
    >
      {/* Hoofdstukken */}
      <div role="tablist" className="flex flex-wrap gap-x-mw-4 gap-y-2">
        {slides.map((x, i) => (
          <button
            key={x.label}
            type="button"
            role="tab"
            aria-selected={i === n}
            onClick={() => ga(i)}
            className={`border-b-2 pb-1 text-audit transition-colors ${
              i === n ? "border-moroww-label text-moroww-dark" : "border-transparent text-moroww-ink-2 hover:text-moroww-dark"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div className="mt-mw-4 grid grid-cols-1 items-center gap-mw-5 sm:grid-cols-12">
        <div key={`f${n}`} className="sm:col-span-7 animate-[mw-fade_500ms_ease-out] motion-reduce:animate-none">
          <FotoKnop index={s.index} sizes="(max-width: 640px) 100vw, 35vw" className="aspect-[4/5] w-full rounded-3xl" />
        </div>
        <div key={`t${n}`} className="sm:col-span-5 animate-[mw-fade_500ms_ease-out] motion-reduce:animate-none">
          <p className="text-audit text-moroww-label-tekst tabular-nums">
            {String(n + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </p>
          <h3 className="mt-mw-2 text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-moroww-dark">
            {s.kop}
          </h3>
          <p className="mt-mw-3 text-body-lg text-moroww-ink-2">{s.tekst}</p>
          <div className="mt-mw-5 flex gap-2">
            <button
              type="button"
              onClick={() => ga(n - 1)}
              aria-label={labels.vorige}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-moroww-rule bg-white/70 text-moroww-dark transition-colors hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => ga(n + 1)}
              aria-label={labels.volgende}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-moroww-dark text-white transition-colors hover:bg-moroww-dark/85"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
