import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CloudBackground } from '../shared/CloudBackground'
import { UnderlineSvg } from '../shared/BrandIcons'
import { SoundToggle } from '../shared/SoundToggle'
import { skyAudio } from '../shared/skyAudio'
import { CloudReveal } from './CloudReveal'
import './Landing.css'

const EXIT_DURATION_MS = 480

export function Landing() {
  const navigate = useNavigate()
  const [leaving, setLeaving] = useState(false)
  const [ripple, setRipple] = useState(null)
  const heroRef = useRef(null)
  const exitTimerRef = useRef(null)

  useEffect(() => {
    document.title = 'Welcome Boss · Snegithan'
    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current)
    }
  }, [])

  const triggerEnter = (clientX, clientY) => {
    if (leaving) return

    const x = typeof clientX === 'number' ? clientX : window.innerWidth / 2
    const y = typeof clientY === 'number' ? clientY : window.innerHeight / 2

    skyAudio.unlockOnGesture()
    skyAudio.playEnterChime()

    setRipple({ x, y, id: Date.now() })
    setLeaving(true)

    exitTimerRef.current = window.setTimeout(() => {
      navigate('/dashboard/scheduler')
    }, EXIT_DURATION_MS)
  }

  const handlePointerMove = (event) => {
    if (!heroRef.current || event.pointerType !== 'mouse') return
    const nx = (event.clientX / window.innerWidth - 0.5) * 2
    const ny = (event.clientY / window.innerHeight - 0.5) * 2
    heroRef.current.style.setProperty('--px', `${(nx * -8).toFixed(1)}px`)
    heroRef.current.style.setProperty('--py', `${(ny * -5).toFixed(1)}px`)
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
      ref={heroRef}
      className={`lnd-hero${leaving ? ' is-leaving' : ''}`}
      role="button"
      tabIndex={0}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      aria-label="Tap anywhere to enter Snegithan Dashboard"
    >
      <CloudBackground intensity="hero" />
      <SoundToggle className="snd-toggle--floating" />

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
          Snegithan is ready to keep your knowledge structured and Boss&apos;s
          Calendar live.
        </p>
      </section>

      <CloudReveal phase={leaving ? 'leaving' : 'enter'} />

      <div className="lnd-exit-veil" aria-hidden="true" />

      {ripple ? (
        <span
          key={ripple.id}
          className="lnd-ripple"
          style={{ left: ripple.x, top: ripple.y }}
          aria-hidden="true"
        />
      ) : null}

      <div className="lnd-bottom-cue" aria-hidden="true">
        <span className="lnd-touch-hint">
          <span className="lnd-touch-ring" />
          <span>Tap anywhere to enter</span>
        </span>
      </div>
    </main>
  )
}
