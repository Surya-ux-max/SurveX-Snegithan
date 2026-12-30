import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CloudBackground } from '../shared/CloudBackground'
import { UnderlineSvg } from '../shared/BrandIcons'
import './Landing.css'

export function Landing() {
  const navigate = useNavigate()
  const [ripple, setRipple] = useState(null)
  const [leaving, setLeaving] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const triggerEnter = (clientX, clientY) => {
    if (leaving) return

    const x = typeof clientX === 'number' ? clientX : window.innerWidth / 2
    const y = typeof clientY === 'number' ? clientY : window.innerHeight / 2

    setRipple({ x, y, id: Date.now() })
    setLeaving(true)

    timerRef.current = window.setTimeout(() => {
      navigate('/dashboard/scheduler')
    }, 520)
  }

  const handlePointerDown = (event) => {
    triggerEnter(event.clientX, event.clientY)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      triggerEnter()
    }
  }

  return (
    <main
      className={`lnd-hero${leaving ? ' is-leaving' : ''}`}
      role="button"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      aria-label="Tap anywhere to enter Snegithan Dashboard"
    >
      <CloudBackground intensity="hero" />

      {ripple ? (
        <span
          key={ripple.id}
          className="lnd-ripple"
          style={{ left: ripple.x, top: ripple.y }}
          aria-hidden="true"
        />
      ) : null}

      <section className="lnd-hero-content" aria-labelledby="landing-title">
        <div className="lnd-eyebrow">
          <span className="lnd-eyebrow-dot" aria-hidden="true" />
          <span>Your agent is onboarded</span>
        </div>

        <h1 id="landing-title" className="lnd-title">
          Welcome{' '}
          <span className="lnd-title-accent">
            Boss
            <UnderlineSvg className="lnd-underline-svg" />
          </span>
          .
        </h1>

        <p className="lnd-subtitle">
          Snegithan is ready in Slate Workspace — turning your team&apos;s knowledge
          into structured context and live schedule updates.
        </p>

        <span className="lnd-touch-hint" aria-hidden="true">
          <span className="lnd-touch-ring" />
          <span>Tap anywhere to enter</span>
        </span>
      </section>
    </main>
  )
}
