// De vijf CTA-blokken uit de kennisbank-blueprint.
//
// Kop en tekst liggen vast; alleen de openingszin (`intro`) varieert per
// pagina en per sectie. Zo hoort een CTA nooit als losse knoppen in de body
// geschreven te worden — dat maakt van de kennisbank een verkooppagina.
//
// Een witte kaart met zachte schaduw, zodat de actie loskomt van de lopende
// tekst zonder er een verkoopblok van te maken.

import Link from 'next/link'
import type { ReactNode } from 'react'

type CtaKind = 'eigenaars' | 'advisory' | 'hub' | 'rekenmodule' | 'vraag' | 'gesprek'

interface Props {
  kind: CtaKind
  intro?: string
}

interface Variant {
  actie: string        // draagt de auditlijn — type actie in kleine kapitalen
  title: string
  body: string
  label: string
  href: string
  external: boolean
}

const VARIANTS: Record<CtaKind, Variant> = {
  advisory: {
    actie:    'moroww advisory',
    title:    'Loop je hierop vast?',
    body:     'Vertel ons wat er speelt. Je krijgt een plan op papier: wat er moet gebeuren, wie het doet, wanneer, en wat het kost.',
    label:    'vertel ons je vraag',
    href:     '/advisory/contact',
    external: false,
  },
  hub: {
    actie:    'moroww hub',
    title:    'Moet er tussen twee gasten iets gebeuren?',
    body:     'Vraag het in de hub. Wij kiezen de partner die het snelst kan en volgen op tot het geregeld is, met foto.',
    label:    'naar moroww hub',
    href:     'https://hub.moroww.com',
    external: true,
  },
  eigenaars: {
    actie:    'voor eigenaars',
    title:    'De juiste mensen rond je huis',
    body:     'moroww brengt eigenaars en beheerders samen met de juiste mensen rond hun huis: partners die je huis draaiende houden, iemand die de weg al kent, en gasten die bij je huis passen.',
    label:    'bekijk wat moroww voor eigenaars doet',
    href:     '/voor-eigenaars',
    external: false,
  },
  rekenmodule: {
    actie:    'rekenmodule',
    title:    'Wat levert jouw woning op?',
    body:     'Reken het door met echte cijfers uit de collectie, en met alle kosten erin. Ook die van ons.',
    label:    'Bereken je opbrengst',
    href:     '/kennis/rendement-vakantiewoning-berekenen',
    external: false,
  },
  vraag: {
    actie:    'vraag het aan moroww',
    title:    'Niet zeker over jouw situatie?',
    body:     'Stuur je vraag naar info@moroww.com. We antwoorden binnen twee werkdagen, ook als je woning niet in aanmerking komt voor de collectie.',
    label:    'Stel je vraag',
    href:     'mailto:info@moroww.com',
    external: true,
  },
  gesprek: {
    actie:    'gesprek',
    title:    'Liever meteen iemand spreken?',
    body:     'Kies zelf een moment voor een digitaal gesprek van dertig minuten.',
    label:    'Kies een moment',
    href:     'https://calendar.app.google/BH8wYeA9AGf6KrUz7',
    external: true,
  },
}

function Knop({
  href,
  external,
  children,
}: {
  href: string
  external: boolean
  children: ReactNode
}) {
  const cls = 'inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold bg-moroww-orange text-moroww-dark hover:bg-moroww-orange/85 transition-colors'
  if (external) {
    const isMail = href.startsWith('mailto:')
    return (
      <a
        href={href}
        target={isMail ? undefined : '_blank'}
        rel={isMail ? undefined : 'noopener noreferrer'}
        className={cls}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}

export function Cta({ kind, intro }: Props) {
  const v = VARIANTS[kind]

  return (
    <section className="mt-mw-8 mb-mw-6 rounded-3xl border border-moroww-rule bg-white p-6 md:p-8 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.45)]">
      <p className="text-audit text-moroww-label-tekst">{v.actie}</p>
      <h3 className="mt-mw-3 text-h3 text-moroww-dark">{v.title}</h3>
      <p className="mt-mw-3 text-body text-moroww-dark">
        {intro ? `${intro} ` : ''}
        {v.body}
      </p>
      <div className="mt-mw-5">
        <Knop href={v.href} external={v.external}>
          <span>{v.label}</span>
          <span aria-hidden>→</span>
        </Knop>
      </div>
    </section>
  )
}

interface VerderLezenItem {
  href: string
  title: string
  eyebrow?: string
}

// CTA-E · verder lezen. Vier tegels: drie gerelateerde pagina's plus altijd
// het overzicht voor eigenaars als vierde.
export function VerderLezen({ items }: { items: VerderLezenItem[] }) {
  const withPoort: VerderLezenItem[] = [
    ...items.slice(0, 3),
    { href: '/voor-eigenaars', title: 'Voor eigenaars', eyebrow: 'hub, advisory en beheer' },
  ]
  return (
    <section className="my-16 pt-4">
      <p className="text-xs uppercase tracking-widest text-moroww-label-tekst mb-6">verder lezen</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {withPoort.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            className="group flex flex-col justify-between gap-6 min-h-[150px] bg-white border border-moroww-rule rounded-3xl p-6 shadow-[0_30px_60px_-40px_rgba(26,26,26,0.35)] hover:-translate-y-0.5 hover:shadow-[0_36px_70px_-40px_rgba(26,26,26,0.5)] transition-[transform,box-shadow] duration-300 motion-reduce:transition-none"
          >
            {it.eyebrow && (
              <p className="text-[11px] uppercase tracking-widest text-moroww-label-tekst mb-2">{it.eyebrow}</p>
            )}
            <p className="text-moroww-dark font-semibold leading-snug">{it.title}</p>
            <span className="self-end inline-flex h-9 w-9 items-center justify-center rounded-full bg-moroww-blush text-moroww-dark group-hover:bg-moroww-orange transition-colors" aria-hidden>→</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
