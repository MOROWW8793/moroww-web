'use client'

import { useEffect } from 'react'
import { FoutMelden } from './FoutMelden'

// Wat een bezoeker ziet als een pagina breekt: opnieuw proberen, of melden.
export function FoutScherm({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  const pad = typeof window !== 'undefined' ? window.location.pathname : ''
  const taal = pad.startsWith('/en') ? 'en' : pad.startsWith('/fr') ? 'fr' : 'nl'
  const nl = taal === 'nl'
  const fr = taal === 'fr'
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-32">
      <div className="w-full max-w-md">
        <p className="text-audit text-moroww-label-tekst">{nl ? 'er ging iets mis' : fr ? 'un problème est survenu' : 'something went wrong'}</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-moroww-dark">
          {nl ? 'deze pagina laadt niet.' : fr ? 'cette page ne s\'est pas chargée.' : 'this page did not load.'}
        </h1>
        <p className="mt-4 text-body text-moroww-ink-2">
          {nl ? 'Probeer het opnieuw. Lukt het nog altijd niet, laat het ons weten: dan lossen we het op.' : fr ? 'Réessayez. Si cela échoue encore, dites-le-nous et nous corrigeons.' : 'Try again. If it still fails, let us know and we will fix it.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" onClick={reset} className="rounded-full bg-moroww-orange px-6 py-3 text-sm font-semibold text-moroww-dark">
            {nl ? 'probeer opnieuw' : fr ? 'réessayer' : 'try again'}
          </button>
          <a href={nl ? '/' : fr ? '/fr' : '/en'} className="text-sm text-moroww-dark underline underline-offset-4">
            {nl ? 'naar de homepage' : fr ? 'vers la page d\'accueil' : 'to the homepage'}
          </a>
        </div>
        <div className="mt-8 rounded-2xl border border-moroww-rule bg-white/60 p-5">
          <FoutMelden fout={error.digest ?? error.message} context="paginafout" taal={taal} open />
        </div>
      </div>
    </main>
  )
}
