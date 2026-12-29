import { SkyClouds, UnderlineSvg } from './SkyClouds'
import './Landing.css'

export function Landing() {
  return (
    <main className="lnd-hero">
      <SkyClouds />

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
          Slate Workspace is ready — turning your team&apos;s knowledge into the
          structured context your agent needs.
        </p>

        <div className="lnd-actions">
          <button type="button" className="lnd-btn lnd-btn--dark">
            Get Slate free
          </button>
          <button type="button" className="lnd-btn lnd-btn--stone">
            Request a demo
          </button>
        </div>
      </section>
    </main>
  )
}
