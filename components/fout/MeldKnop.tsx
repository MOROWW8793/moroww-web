'use client'

import { useState } from 'react'
import { FoutMelden } from './FoutMelden'

// Altijd bereikbaar in de voettekst: "iets werkt niet?" opent een klein venster
// om het te melden, zonder de pagina te verlaten.
export function MeldKnop({ taal = 'nl', className = '' }: { taal?: string; className?: string }) {
  const nl = taal === 'nl'
  const fr = taal === 'fr'
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {nl ? 'iets werkt niet? meld het' : fr ? 'quelque chose ne fonctionne pas ? dites-le-nous' : 'something not working? tell us'}
      </button>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/30 p-4 sm:items-center" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={nl ? 'een fout melden' : fr ? 'signaler un problème' : 'report a problem'}
            className="w-full max-w-md rounded-3xl bg-white p-6 text-moroww-dark shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-h3 font-semibold">{nl ? 'iets werkt niet?' : fr ? 'quelque chose ne fonctionne pas ?' : 'something not working?'}</p>
              <button type="button" onClick={() => setOpen(false)} aria-label={nl ? 'sluiten' : fr ? 'fermer' : 'close'} className="text-2xl leading-none text-moroww-ink-2">×</button>
            </div>
            <p className="mt-2 text-sm text-moroww-ink-2">
              {nl ? 'Laat het ons weten. De pagina waarop je zit, sturen we mee.' : fr ? 'Dites-le-nous. Nous joignons la page où vous vous trouvez.' : 'Let us know. We include the page you are on.'}
            </p>
            <FoutMelden context="voettekst" taal={taal} open className="mt-4" />
          </div>
        </div>
      )}
    </>
  )
}
