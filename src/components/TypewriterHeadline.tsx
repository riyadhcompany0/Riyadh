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
  highlights: string[]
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
  highlights,
  after,
  isRtl,
  reduceMotion,
  className = '',
  id,
}: TypewriterHeadlineProps) {
  const parts = useMemo(() => {
    const b = segmentText(before + ' ')
    const phrase = segmentText(highlights[0] ?? before)
    const a = segmentText(after)
    return { b, phrase, a }
  }, [before, highlights, after])

  const [prefixCount, setPrefixCount] = useState(reduceMotion ? parts.b.length : 0)
  const [phraseCount, setPhraseCount] = useState(
    reduceMotion ? parts.phrase.length : 0,
  )

  useEffect(() => {
    if (reduceMotion || prefixCount >= parts.b.length) return
    const timeout = setTimeout(
      () => setPrefixCount((count) => count + 1),
      prefixCount === 0 ? START_DELAY_MS : CHAR_MS,
    )
    return () => clearTimeout(timeout)
  }, [parts.b.length, prefixCount, reduceMotion])

  useEffect(() => {
    if (reduceMotion || prefixCount < parts.b.length) return
    if (phraseCount >= parts.phrase.length) return
    const timeout = setTimeout(() => setPhraseCount((count) => count + 1), CHAR_MS)
    return () => clearTimeout(timeout)
  }, [parts.b.length, parts.phrase.length, phraseCount, prefixCount, reduceMotion])

  const visiblePrefixCount = reduceMotion ? parts.b.length : prefixCount
  const visiblePhraseCount = reduceMotion ? parts.phrase.length : phraseCount
  const typedBefore = parts.b.slice(0, visiblePrefixCount).join('')
  const typedHighlight = parts.phrase.slice(0, visiblePhraseCount).join('')
  const highlightDone = visiblePhraseCount >= parts.phrase.length
  const finished = visiblePrefixCount >= parts.b.length && highlightDone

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
      aria-label={`${before} ${highlights[0] ?? ''}${after}`}
    >
      {/* Invisible full text reserves the final layout, so nothing shifts */}
      <span aria-hidden className="invisible block">
        {before} <span>{parts.phrase.join('')}</span>{after}
      </span>

      {/* Visible typed text overlays the placeholder */}
      <span aria-hidden className="absolute inset-0 block">
        {typedBefore}
        <span className="relative inline-block">
          {typedHighlight}
          {highlightBar(highlightDone)}
        </span>
        {parts.a.join('')}
        <span className="relative inline-block w-0 overflow-visible">
          <span
            className={`absolute top-[0.1em] h-[0.9em] w-[3px] bg-current transition-opacity duration-500 ${
              finished ? 'opacity-0' : 'opacity-100'
            }`}
            style={{ insetInlineStart: '0.05em' }}
          />
        </span>
      </span>
    </h1>
  )
}
