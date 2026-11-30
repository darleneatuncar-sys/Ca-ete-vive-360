import { useEffect, useState } from 'react'

export default function TextType({
  text,
  typingSpeed = 75,
  pauseDuration = 1500,
  deletingSpeed = 50,
  cursorStyle = 'underscore',
  cursorGlide = false,
  showCursor = true,
  cursorColor = 'currentColor',
  cursorBlinkDuration = 0.5,
  cursorCharacter = '_',
  prefix = '',
  prefixColor = 'currentColor',
}) {
  const phrases = Array.isArray(text) ? text : [text]
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [visibleText, setVisibleText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reduceMotion || phrases.length === 0) return undefined

    const activePhrase = phrases[phraseIndex] || ''
    const complete = visibleText === activePhrase
    const empty = visibleText.length === 0
    const delay = complete && !isDeleting
      ? pauseDuration
      : isDeleting
        ? deletingSpeed
        : typingSpeed

    const timer = window.setTimeout(() => {
      if (complete && !isDeleting) {
        setIsDeleting(true)
      } else if (isDeleting && empty) {
        setIsDeleting(false)
        setPhraseIndex((index) => (index + 1) % phrases.length)
      } else {
        setVisibleText((current) =>
          isDeleting ? current.slice(0, -1) : activePhrase.slice(0, current.length + 1),
        )
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [deletingSpeed, isDeleting, pauseDuration, phraseIndex, phrases, reduceMotion, typingSpeed, visibleText])

  const displayedText = reduceMotion ? phrases[0] || '' : visibleText

  return (
    <span aria-label={`${prefix}${phrases[0] || ''}`}>
      {prefix && <span style={{ color: prefixColor }}>{prefix}</span>}
      <span aria-hidden="true">{displayedText}</span>
      {showCursor && !reduceMotion && (
        <span
          aria-hidden="true"
          className={`text-type-cursor ${cursorGlide ? 'text-type-cursor-glide' : ''} ${cursorStyle === 'underscore' ? 'text-type-cursor-underscore' : ''}`}
          style={{ color: cursorColor, '--cursor-blink-duration': `${cursorBlinkDuration}s` }}
        >
          {cursorCharacter}
        </span>
      )}
    </span>
  )
}
