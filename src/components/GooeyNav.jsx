import { useEffect, useMemo, useState } from 'react'

export default function GooeyNav({
  items,
  initialActiveIndex = 0,
  activeIndex,
  theme = 'dark',
  size = 'md',
  frame = false,
  particleCount = 15,
  spread = 56,
  hoverEffect = false,
  onChange,
}) {
  const [selectedIndex, setSelectedIndex] = useState(activeIndex ?? initialActiveIndex)
  const [burst, setBurst] = useState(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setSelectedIndex(activeIndex ?? initialActiveIndex)
  }, [activeIndex, initialActiveIndex])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const particles = useMemo(
    () => Array.from({ length: particleCount }, (_, index) => {
      const angle = (Math.PI * 2 * index) / particleCount
      return {
        id: index,
        x: Math.cos(angle) * spread,
        y: Math.sin(angle) * spread,
      }
    }),
    [particleCount, spread],
  )

  const selectItem = (index, item) => {
    setSelectedIndex(index)
    if (!reduceMotion) {
      setBurst({ index, key: Date.now() })
      window.setTimeout(() => setBurst(null), 180)
    }
    onChange?.(index, item)
  }

  return (
    <nav
      className={`gooey-nav gooey-nav-${theme} gooey-nav-${size} ${frame ? 'gooey-nav-frame' : ''}`}
      aria-label="Navegación principal"
    >
      {items.map((item, index) => (
        <button
          key={item.id || item.label}
          type="button"
          onClick={() => selectItem(index, item)}
          className={`gooey-nav-button ${hoverEffect ? 'gooey-nav-hover' : ''} ${
            selectedIndex === index ? 'gooey-nav-active' : ''
          }`}
          aria-current={selectedIndex === index ? 'page' : undefined}
        >
          {item.label}
          {burst?.index === index && (
            <span key={burst.key} className="gooey-nav-burst" aria-hidden="true">
              {particles.map((particle) => (
                <span
                  key={particle.id}
                  className="gooey-nav-particle"
                  style={{ '--particle-x': `${particle.x}px`, '--particle-y': `${particle.y}px` }}
                />
              ))}
            </span>
          )}
        </button>
      ))}
    </nav>
  )
}
