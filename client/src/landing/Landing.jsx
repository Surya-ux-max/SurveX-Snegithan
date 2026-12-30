import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CloudBackground } from '../shared/CloudBackground'
import { UnderlineSvg } from '../shared/BrandIcons'
import { SoundToggle } from '../shared/SoundToggle'
import { skyAudio } from '../shared/skyAudio'
import { CloudReveal } from './CloudReveal'
import './Landing.css'

const INTRO_DURATION_MS = 3300
const EXIT_DURATION_MS = 620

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
  const heroRef = useRef(null)
  const introTimerRef = useRef(null)
  const exitTimerRef = useRef(null)

  useEffect(() => {
    document.title = 'Welcome Boss · Snegithan'
  }, [])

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
    skyAudio.unlockOnGesture()
    skyAudio.playEnterChime()

    exitTimerRef.current = window.setTimeout(() => {
      navigate('/dashboard/scheduler')
    }, EXIT_DURATION_MS)
  }

  const handlePointerMove = (event) => {
    if (!heroRef.current || event.pointerType !== 'mouse') return
    const nx = (event.clientX / window.innerWidth - 0.5) * 2
    const ny = (event.clientY / window.innerHeight - 0.5) * 2
    heroRef.current.style.setProperty('--px', `${(nx * -10).toFixed(1)}px`)
    heroRef.current.style.setProperty('--py', `${(ny * -7).toFixed(1)}px`)
  }

  const handlePointerDown = (event) => {
    skyAudio.unlockOnGesture()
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
      skyAudio.unlockOnGesture()
      if (phase === 'intro') {
        skipIntro()
      } else {
        triggerEnter()
      }
    }
  }

  return (
    <main
      ref={heroRef}
      className={`lnd-hero lnd-hero--${phase}`}
      role="button"
      tabIndex={0}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      aria-label={
        phase === 'intro'
          ? 'Opening animation playing — tap or press Enter to skip'
          : 'Tap anywhere to enter Snegithan Dashboard'
      }
    >
      <CloudBackground intensity="hero" />
      <SoundToggle className="snd-toggle--floating" />

      <section className="lnd-hero-content" aria-labelledby="landing-title">
        <div className="lnd-eyebrow lnd-stagger lnd-stagger--1">
          <span className="lnd-eyebrow-dot" aria-hidden="true" />
          <span>Your agent is onboarded</span>
        </div>

        <h1 id="landing-title" className="lnd-title">
          <span className="lnd-word lnd-word--1">Welcome</span>{' '}
          <span className="lnd-title-accent lnd-word lnd-word--2">
            Boss
            <UnderlineSvg className="lnd-underline-svg" />
          </span>
          <span className="lnd-word lnd-word--3">.</span>
        </h1>

        <p className="lnd-subtitle lnd-stagger lnd-stagger--2">
          Snegithan is ready to manage your knowledge, listen to your commands, and
          keep Boss&apos;s Calendar live.
        </p>
      </section>

      <CloudReveal phase={phase} />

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
          <span>
            {phase === 'intro' ? 'Tap anywhere to skip' : 'Tap anywhere to enter'}
          </span>
        </span>
      </div>
    </main>
  )
}
