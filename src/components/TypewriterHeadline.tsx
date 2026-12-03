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
const ERASE_MS = 38
const PHRASE_PAUSE_MS = 1300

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
    const phrases = (highlights.length > 0 ? highlights : [before]).map(segmentText)
    const longestPhrase = phrases.reduce((longest, phrase) =>
      phrase.length > longest.length ? phrase : longest,
    )
    const a = segmentText(after)
    return { b, phrases, longestPhrase, a }
  }, [before, highlights, after])

  const [prefixCount, setPrefixCount] = useState(reduceMotion ? parts.b.length : 0)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [phraseCount, setPhraseCount] = useState(
    reduceMotion ? parts.phrases[0].length : 0,
  )
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion || prefixCount >= parts.b.length) return
    const timeout = setTimeout(
      () => setPrefixCount((count) => count + 1),
      prefixCount === 0 ? START_DELAY_MS : CHAR_MS,
    )
    return () => clearTimeout(timeout)
  }, [parts.b.length, prefixCount, reduceMotion])

  const activePhrase = parts.phrases[phraseIndex] ?? parts.phrases[0] ?? []

  useEffect(() => {
    if (reduceMotion || prefixCount < parts.b.length) return
    const timeout = setTimeout(() => {
      if (deleting) {
        if (phraseCount === 0) {
          setPhraseIndex((index) => (index + 1) % parts.phrases.length)
          setDeleting(false)
        } else {
          setPhraseCount((count) => count - 1)
        }
      } else if (phraseCount >= activePhrase.length) {
        setDeleting(true)
      } else {
        setPhraseCount((count) => count + 1)
      }
    }, deleting ? ERASE_MS : phraseCount >= activePhrase.length ? PHRASE_PAUSE_MS : CHAR_MS)
    return () => clearTimeout(timeout)
  }, [
    activePhrase.length,
    deleting,
    parts.b.length,
    parts.phrases.length,
    phraseCount,
    prefixCount,
    reduceMotion,
  ])

  const visiblePrefixCount = reduceMotion ? parts.b.length : prefixCount
  const visiblePhraseCount = reduceMotion ? activePhrase.length : phraseCount
  const typedBefore = parts.b.slice(0, visiblePrefixCount).join('')
  const typedHighlight = activePhrase.slice(0, visiblePhraseCount).join('')
  const highlightDone = visiblePhraseCount >= activePhrase.length && !deleting
  const finished = highlightDone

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
        {before} <span>{parts.longestPhrase.join('')}</span>
        {after}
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
