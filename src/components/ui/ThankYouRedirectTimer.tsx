'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

interface ThankYouRedirectTimerProps {
  seconds?: number
  fallbackPath?: string
}

/** Counts down and redirects back to the originating page (same-origin referrer or history back). */
export function ThankYouRedirectTimer({
  seconds = 3,
  fallbackPath = '/',
}: ThankYouRedirectTimerProps) {
  const router = useRouter()
  const [remaining, setRemaining] = useState(seconds)

  const goBackToOrigin = () => {
    try {
      if (typeof document !== 'undefined' && document.referrer) {
        const refUrl = new URL(document.referrer)
        if (refUrl.origin === window.location.origin && refUrl.pathname !== '/thank-you') {
          router.replace(`${refUrl.pathname}${refUrl.search}`)
          return
        }
      }
      if (typeof window !== 'undefined' && window.history.length > 1) {
        router.back()
        return
      }
    } catch {
      // Fall back to homepage
    }
    router.replace(fallbackPath)
  }

  useEffect(() => {
    if (remaining <= 0) {
      goBackToOrigin()
      return
    }

    const timer = window.setTimeout(() => {
      setRemaining((prev) => prev - 1)
    }, 1000)

    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining])

  return (
    <div className="flex flex-col items-center gap-1">
      <p className="text-xs font-semibold text-sky-800" aria-live="polite">
        Returning you back in {Math.max(remaining, 0)}s...
      </p>
      <button
        type="button"
        onClick={goBackToOrigin}
        className="text-xs font-bold text-slate-700 hover:text-cockpit-navy"
      >
        ← Go Back Now
      </button>
    </div>
  )
}
