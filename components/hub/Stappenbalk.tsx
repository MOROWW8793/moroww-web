import type { Locale } from '@/lib/woningen';
import { toegangTekst } from '@/lib/hub/tekst-toegang';

// De vier stappen van aanmelden tot opstarten, zoals bovenaan elk aanmeldscherm.
export function Stappenbalk({ nu, taal = 'nl' }: { nu: 1 | 2 | 3 | 4; taal?: Locale }) {
  const t = toegangTekst(taal);
  return (
    <ol className="aanmeld-stappen" aria-label={t.stappenAria}>
      {t.stappen.map((s, i) => (
        <li key={s} className={i + 1 <= nu ? 'aan' : ''} aria-current={i + 1 === nu ? 'step' : undefined}>{i + 1}. {s}</li>
      ))}
    </ol>
  );
}
