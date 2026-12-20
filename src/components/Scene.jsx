import { useEffect, useRef } from 'react'
import { profile } from '../data/profile.js'

const GATES = [0, 1, 2, 3, 4, 5, 6, 7]

/**
 * The film set behind the home page: light frames that recede into the distance, with the portrait
 * in front. It stays still while the page scrolls over it. Scrolling and the mouse move the camera,
 * if motion is allowed.
 */
export function Scene() {
  const scene = useRef(null)

  useEffect(() => {
    const motion = window.matchMedia?.('(prefers-reduced-motion: no-preference)')
    if (!motion) return undefined

    let frame = 0
    const camera = { x: 0, y: 0, dolly: 0 }
    const update = (change) => {
      if (!motion.matches) return
      Object.assign(camera, change)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        for (const [name, value] of Object.entries(camera)) scene.current?.style.setProperty(`--${name}`, value.toFixed(3))
      })
    }
    const onScroll = () => update({ dolly: Math.min(window.scrollY / window.innerHeight, 1) })
    const onPointerMove = ({ pointerType, clientX, clientY }) => {
      if (pointerType !== 'mouse') return
      update({ x: clientX / window.innerWidth - 0.5, y: clientY / window.innerHeight - 0.5 })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <div className="scene" ref={scene}>
      <div aria-hidden="true" className="scene__set">
        <div className="scene__gates">
          {GATES.map((step) => <span key={step} style={{ '--step': step }} />)}
        </div>
      </div>
      <img
        alt={`Portrait of ${profile.name} in a burgundy jacket, lit by orange light`}
        className="scene__portrait"
        fetchPriority="high"
        height="1040"
        sizes="(min-width: 861px) 78vh, 90vw"
        src="/portrait-880.webp"
        srcSet="/portrait-520.webp 520w, /portrait-880.webp 880w"
        width="880"
      />
      <div className="scene__shade" />
    </div>
  )
}
