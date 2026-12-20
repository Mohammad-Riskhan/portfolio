import { useEffect, useRef } from 'react'
import { profile } from '../data/profile.js'
import { Slab } from './Slab.jsx'

/** The portrait stands on three blocks. The scene turns slightly with a mouse, if motion is allowed. */
export function PortraitStage() {
  const stage = useRef(null)

  useEffect(() => {
    const allowed = window.matchMedia?.('(hover: hover) and (prefers-reduced-motion: no-preference)')
    if (!allowed) return undefined

    let frame = 0
    const onPointerMove = ({ clientX, clientY }) => {
      if (!allowed.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        stage.current?.style.setProperty('--pointer-x', (clientX / window.innerWidth - 0.5).toFixed(3))
        stage.current?.style.setProperty('--pointer-y', (clientY / window.innerHeight - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <div className="stage" ref={stage}>
      <div className="stage__scene">
        <div className="stage__panel" />
        <img
          alt={`Portrait of ${profile.name} in a dark suit and lilac tie`}
          className="stage__portrait"
          fetchPriority="high"
          height="1042"
          sizes="(min-width: 960px) 400px, 70vw"
          src="/portrait-960.webp"
          srcSet="/portrait-480.webp 480w, /portrait-960.webp 960w"
          width="960"
        />
        <div aria-hidden="true" className="stage__blocks">
          <Slab name="React" tone="light" />
          <Slab name="Spring Boot" tone="dark" />
          <Slab name="MySQL" tone="lilac" />
        </div>
      </div>
    </div>
  )
}
