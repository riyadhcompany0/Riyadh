import { useEffect, useState } from 'react'

const QUERY = '(min-width: 1024px) and (pointer: fine)'

/**
 * True only on desktop-sized devices with a precise pointer. Used to keep
 * decorative floating/parallax motion off phones and touch-only tablets.
 */
export function useFinePointer(): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(QUERY).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const update = () => setMatches(media.matches)

    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return matches
}
