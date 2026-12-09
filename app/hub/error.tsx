'use client'

import { FoutScherm } from '@/components/fout/FoutScherm'

export default function Fout(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <FoutScherm {...props} />
}
