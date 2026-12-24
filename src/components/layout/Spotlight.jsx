import { useEffect, useRef } from 'react'

/**
 * Soft radial glow that follows the cursor (adapted from brittanychiang.com):
 * a 600px circle of blue-700 at 15% opacity, fading out by 80%.
 *
 * - Desktop only (>= 1024px with a fine pointer). Touch devices have no cursor.
 * - Updates CSS variables inside requestAnimationFrame, so React never re-renders
 *   on mouse move.
 * - pointer-events-none, so it never blocks clicks or text selection.
 */
export default function Spotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const desktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)')
    let frame = 0

    const onMove = (e) => {
      if (!desktop.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--x', `${e.clientX}px`)
        el.style.setProperty('--y', `${e.clientY}px`)
        el.style.opacity = '1'
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), var(--color-spotlight), transparent 80%)',
      }}
    />
  )
}
