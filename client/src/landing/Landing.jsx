import { useNavigate } from 'react-router-dom'
import { CloudBackground } from '../shared/CloudBackground'
import { UnderlineSvg } from '../shared/BrandIcons'
import './Landing.css'

export function Landing() {
  const navigate = useNavigate()

  return (
    <main className="lnd-hero">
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

        <div className="lnd-actions">
          <button
            type="button"
            className="lnd-btn lnd-btn--dark"
            onClick={() => navigate('/dashboard/scheduler')}
          >
            Open Scheduler
          </button>
          <button
            type="button"
            className="lnd-btn lnd-btn--stone"
            onClick={() => navigate('/dashboard/calendar')}
          >
            Boss&apos;s Calendar
          </button>
        </div>
      </section>
    </main>
  )
}
