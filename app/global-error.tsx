'use client'

import './globals.css'
import { FoutScherm } from '@/components/fout/FoutScherm'

// Valt de hele site om (ook de layout), dan dit scherm, met een eigen <html>.
export default function GlobaleFout(props: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="nl-BE">
      <body className="bg-moroww-blush font-sans text-moroww-dark antialiased">
        <FoutScherm {...props} />
      </body>
    </html>
  )
}
