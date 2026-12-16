'use client'

// Taalkeuze op de eigenaarskant. De klik zet ook de taalcookie van next-intl:
// zonder dat stuurt de site wie eerder Frans koos vanaf een Nederlands adres
// meteen terug naar het Frans.
export function TaalWissel({ talen }: { talen: { code: string; href: string }[] }) {
  return (
    <span className="ve-talen">
      {talen.map(({ code, href }) => (
        <a
          key={code}
          href={href}
          lang={code}
          hrefLang={code}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; samesite=lax`
          }}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </span>
  )
}
