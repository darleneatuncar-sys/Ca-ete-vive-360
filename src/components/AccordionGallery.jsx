import { useEffect, useRef, useState } from 'react'

export default function AccordionGallery({
  items,
  defaultIndex = 0,
  trigger = 'hover',
  showLabels = true,
  height = 460,
  gap = 10,
  radius = 16,
}) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex)
  const [paused, setPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const trackRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (paused || reduceMotion) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length)
    }, 2000)
    return () => window.clearInterval(timer)
  }, [items.length, paused, reduceMotion])

  useEffect(() => {
    const track = trackRef.current
    const item = itemRefs.current[activeIndex]
    if (!track || !item) return

    const canScroll = track.scrollWidth > track.clientWidth + 4
    if (!canScroll) return

    const left =
      item.offsetLeft - (track.clientWidth - item.clientWidth) / 2
    track.scrollTo({
      left: Math.max(0, left),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [activeIndex, reduceMotion])

  return (
    <div
      ref={trackRef}
      className="flex h-[420px] snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-1 [-webkit-overflow-scrolling:touch] sm:h-[460px] sm:overflow-hidden sm:px-0"
      style={{ gap, borderRadius: radius }}
      role="region"
      aria-label="Destinos destacados"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {items.map((item, index) => {
        const active = activeIndex === index
        return (
          <button
            key={item.label}
            ref={(el) => {
              itemRefs.current[index] = el
            }}
            type="button"
            onClick={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onMouseEnter={() => {
              if (trigger === 'hover') setActiveIndex(index)
            }}
            aria-pressed={active}
            className={`group relative w-[calc(100vw-2.75rem)] max-w-[420px] shrink-0 snap-start overflow-hidden bg-teal-950 text-left sm:w-auto sm:max-w-none sm:min-w-0 sm:shrink ${
              active ? 'sm:flex-[2.8]' : 'sm:flex-1'
            }`}
            style={{ borderRadius: radius }}
          >
            <img
              src={item.image}
              alt={item.label}
              onError={(event) => event.currentTarget.classList.add('hidden')}
              className={`h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] ${
                active ? '' : 'grayscale'
              }`}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/95 to-transparent" />
            {showLabels && (
              <span className="absolute inset-x-0 bottom-0 p-4 pb-5 text-white sm:p-5">
                <span
                  className={`block text-lg font-extrabold leading-snug drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] transition-opacity duration-200 ease-out ${
                    active ? 'opacity-100' : 'opacity-95'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`mt-1.5 block w-full max-w-none text-sm leading-snug text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] transition duration-200 ease-out sm:max-w-sm ${
                    active
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-1 opacity-0'
                  }`}
                >
                  {item.description}
                </span>
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
