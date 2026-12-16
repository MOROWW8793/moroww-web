'use client'

import { useEffect } from 'react'
import { TOESTEMMING_COOKIE, TOESTEMMING_GEWIJZIGD, leesToestemming } from '@/lib/toestemming'

// Google Analytics laadt alleen met toestemming voor 'statistiek' en alleen
// waar NEXT_PUBLIC_GA_ID gezet is (productie). Zonder toestemming gaat er
// niets naar Google en staat er geen cookie van Google op het toestel.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function magMeten() {
  const rij = document.cookie.split('; ').find((c) => c.startsWith(`${TOESTEMMING_COOKIE}=`))
  return leesToestemming(rij?.slice(TOESTEMMING_COOKIE.length + 1))?.doelen.includes('statistiek') ?? false
}

function wisCookies() {
  const delen = window.location.hostname.split('.')
  const domeinen = delen.map((_, i) => delen.slice(i).join('.')).filter((d) => d.includes('.'))
  for (const naam of document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => n === '_ga' || n.startsWith('_ga_'))) {
    document.cookie = `${naam}=; Max-Age=0; path=/`
    for (const d of domeinen) document.cookie = `${naam}=; Max-Age=0; path=/; domain=.${d}`
  }
}

export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return
    const uit = `ga-disable-${GA_ID}` as keyof Window
    function pasToe() {
      const win = window as unknown as Record<string, unknown>
      if (!magMeten()) {
        // Toestemming ingetrokken (of nooit gegeven): meten stopt en de cookies gaan weg.
        win[uit] = true
        wisCookies()
        return
      }
      win[uit] = false
      if (window.gtag) return
      window.dataLayer = window.dataLayer ?? []
      window.gtag = function gtag() {
        // gtag.js verwacht het arguments-object zelf in de dataLayer.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', GA_ID)
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
      document.head.appendChild(script)
    }
    pasToe()
    window.addEventListener(TOESTEMMING_GEWIJZIGD, pasToe)
    return () => window.removeEventListener(TOESTEMMING_GEWIJZIGD, pasToe)
  }, [])
  return null
}
