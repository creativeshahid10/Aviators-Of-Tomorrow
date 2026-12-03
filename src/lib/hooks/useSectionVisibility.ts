'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Tracks whether a section is currently visible in the viewport AND the browser tab is active.
 * Used to pause videos off-screen and play only when visible.
 */
export function useSectionVisibility<T extends HTMLElement = HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inViewport, setInViewport] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setInViewport(entry.isIntersecting)
        }
      },
      { threshold }
    )

    observer.observe(el)

    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === 'visible')
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [threshold])

  return { ref, isVisible: inViewport && tabVisible }
}
