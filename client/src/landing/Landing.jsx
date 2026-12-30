import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CloudBackground } from '../shared/CloudBackground'
import { UnderlineSvg } from '../shared/BrandIcons'
import { CloudReveal } from './CloudReveal'
import './Landing.css'

const INTRO_DURATION_MS = 2850
const EXIT_DURATION_MS = 520

function getInitialPhase() {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'ready'
  }
  return 'intro'
}

export function Landing() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState(getInitialPhase) // 'intro' | 'ready' | 'leaving'
  const [ripple, setRipple] = useState(null)
  const introTimerRef = useRef(null)
  const exitTimerRef = useRef(null)

  useEffect(() => {
    if (phase !== 'intro') return undefined

    introTimerRef.current = window.setTimeout(() => {
      setPhase('ready')
    }, INTRO_DURATION_MS)

    return () => {
      if (introTimerRef.current) window.clearTimeout(introTimerRef.current)
    }
  }, [phase])

  useEffect(() => {
    return () => {
      if (introTimerRef.current) window.clearTimeout(introTimerRef.current)
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current)
    }
  }, [])

  const skipIntro = () => {
    if (introTimerRef.current) window.clearTimeout(introTimerRef.current)
    setPhase('ready')
  }

  const triggerEnter = (clientX, clientY) => {
    if (phase === 'leaving') return

    const x = typeof clientX === 'number' ? clientX : window.innerWidth / 2
    const y = typeof clientY === 'number' ? clientY : window.innerHeight / 2

    setRipple({ x, y, id: Date.now() })
    setPhase('leaving')

    exitTimerRef.current = window.setTimeout(() => {
      navigate('/dashboard/scheduler')
    }, EXIT_DURATION_MS)
  }

  const handlePointerDown = (event) => {
    if (phase === 'intro') {
      skipIntro()
      return
    }
    triggerEnter(event.clientX, event.clientY)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && phase === 'intro') {
      event.preventDefault()
      skipIntro()
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (phase === 'intro') {
        skipIntro()
      } else {
        triggerEnter()
      }
    }
  }

  return (
    <main
      className={`lnd-hero lnd-hero--${phase}`}
      role="button"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      aria-label={
        phase === 'intro'
          ? 'Cloud intro playing — tap or press Enter to skip'
          : 'Tap anywhere to enter Snegithan Dashboard'
      }
    >
      <CloudBackground intensity="hero" />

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
      </section>

      <CloudReveal phase={phase} />

      <span className="lnd-touch-hint" aria-hidden="true">
        <span className="lnd-touch-ring" />
        <span>
          {phase === 'intro' ? 'Tap anywhere to skip' : 'Tap anywhere to enter'}
        </span>
      </span>

      {ripple ? (
        <span
          key={ripple.id}
          className="lnd-ripple"
          style={{ left: ripple.x, top: ripple.y }}
          aria-hidden="true"
        />
      ) : null}
    </main>
  )
}
