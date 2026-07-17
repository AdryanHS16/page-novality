'use client'

import { useEffect, useState } from 'react'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)

    media.addEventListener('change', update)
    queueMicrotask(update)

    return () => media.removeEventListener('change', update)
  }, [])

  return reduced
}
