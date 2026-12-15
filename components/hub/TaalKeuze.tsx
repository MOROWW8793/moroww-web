import type { Locale } from '@/lib/woningen';

// Taalkeuze binnen het platform. De middleware bewaart de keuze in een cookie
// en stuurt door naar hetzelfde scherm zonder taaldeel in het adres.
const TALEN: [Locale, string][] = [['nl', 'Nederlands'], ['en', 'English'], ['fr', 'Français']];

export function TaalKeuze({ taal, pad }: { taal: Locale; pad: string }) {
  return (
    <p className="klein hub-taal">
      {TALEN.map(([code, naam], i) => (
        <span key={code}>
          {i > 0 ? ' · ' : null}
          {code === taal ? <span aria-current="true">{naam}</span> : <a href={`/${code}${pad}`} lang={code} hrefLang={code}>{naam}</a>}
        </span>
      ))}
    </p>
  );
}
