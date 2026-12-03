import { useEffect, useMemo, useState } from 'react'

function segmentText(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    return Array.from(seg.segment(text), (item) => item.segment)
  }
  return Array.from(text)
}

export type TypewriterHeadlineProps = {
  before: string
  highlight: string
  after: string
  isRtl: boolean
  reduceMotion: boolean
  className?: string
  id?: string
}

const START_DELAY_MS = 300
const CHAR_MS = 70

export function TypewriterHeadline({
  before,
  highlight,
  after,
  isRtl,
  reduceMotion,
  className = '',
  id,
}: TypewriterHeadlineProps) {
  const parts = useMemo(() => {
    const b = segmentText(before + ' ')
    const h = segmentText(highlight)
    const a = segmentText(after)
    return { b, h, a, total: b.length + h.length + a.length }
  }, [before, highlight, after])

  const [count, setCount] = useState(reduceMotion ? parts.total : 0)

  useEffect(() => {
    /* oxlint-disable react-hooks/set-state-in-effect */
    if (reduceMotion) {
      setCount(parts.total)
      return
    }
    setCount(0)
    let interval: ReturnType<typeof setInterval> | undefined
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= parts.total) {
            if (interval) clearInterval(interval)
            return c
          }
          return c + 1
        })
      }, CHAR_MS)
    }, START_DELAY_MS)
    return () => {
      clearTimeout(start)
      if (interval) clearInterval(interval)
    }
    /* oxlint-enable react-hooks/set-state-in-effect */
  }, [parts, isRtl, reduceMotion])

  const bLen = parts.b.length
  const hLen = parts.h.length
  const typedBefore = parts.b.slice(0, Math.min(count, bLen)).join('')
  const typedHighlight = parts.h
    .slice(0, Math.max(0, Math.min(count - bLen, hLen)))
    .join('')
  const typedAfter = parts.a.slice(0, Math.max(0, count - bLen - hLen)).join('')
  const highlightDone = count >= bLen + hLen
  const finished = count >= parts.total

  const highlightBar = (show: boolean) => (
    <span
      aria-hidden
      className="absolute inset-x-0 bottom-[0.1em] -z-10 h-[0.35em] rounded-sm bg-brand-yellow/80"
      style={{
        transformOrigin: isRtl ? 'right' : 'left',
        transform: show ? 'scaleX(1)' : 'scaleX(0)',
        transition: 'transform 500ms ease-out',
      }}
    />
  )

  return (
    <h1
      id={id}
      className={`relative isolate text-center ${className}`}
      dir={isRtl ? 'rtl' : 'ltr'}
      aria-label={before + ' ' + highlight + after}
    >
      {/* Invisible full text reserves the final layout, so nothing shifts */}
      <span aria-hidden className="invisible block">
        {before} <span>{highlight}</span>
        {after}
      </span>

      {/* Visible typed text overlays the placeholder */}
      <span aria-hidden className="absolute inset-0 block">
        {typedBefore}
        <span className="relative inline-block">
          {typedHighlight}
          {highlightBar(highlightDone)}
        </span>
        {typedAfter}
        <span className="relative inline-block w-0 overflow-visible">
          <span
            className={`absolute top-[0.1em] h-[0.9em] w-[3px] bg-current ${
              finished ? 'animate-pulse' : ''
            }`}
            style={{ insetInlineStart: '0.05em' }}
          />
        </span>
      </span>
    </h1>
  )
}
