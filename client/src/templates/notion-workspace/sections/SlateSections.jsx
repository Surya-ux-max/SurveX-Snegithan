import { useState } from 'react'
import {
  CheckIcon,
  FilterIcon,
  LayersIcon,
  PauseIcon,
  PlayIcon,
  SlateEmblem,
} from '../SlateIcons'
import {
  FOOTER_COLUMNS,
  HUB_TABS,
  ORBIT_BADGES,
  PLAYGROUND_TABS,
  PRICING_TIERS,
} from '../data/workspaceData'

const HUB_TAB_KEYS = ['gtm', 'epd', 'cx']

export function ContextHubSection() {
  const [activeTab, setActiveTab] = useState('gtm')
  const [activeBadgeId, setActiveBadgeId] = useState('box')
  const [paused, setPaused] = useState(false)

  const currentTab = HUB_TABS[activeTab]
  const currentBadge =
    ORBIT_BADGES.find((item) => item.id === activeBadgeId) || ORBIT_BADGES[0]

  return (
    <section id="context-hub" className="slt-hub-section">
      <h2 className="slt-hub-headline">Slate knows what your agents don&apos;t.</h2>

      <div className={`slt-hub-arena${paused ? ' is-paused' : ''}`}>
        {/* Dotted SVG Connector Curves */}
        <svg
          className="slt-hub-wires"
          viewBox="0 0 1040 540"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M110 82 C 180 96, 195 162, 232 184"
            stroke="#c9c5bc"
            strokeWidth="1.6"
            strokeDasharray="4 6"
          />
          <path
            d="M72 260 C 138 260, 168 260, 210 262"
            stroke="#c9c5bc"
            strokeWidth="1.6"
            strokeDasharray="4 6"
          />
          <path
            d="M164 432 C 212 406, 224 366, 248 342"
            stroke="#c9c5bc"
            strokeWidth="1.6"
            strokeDasharray="4 6"
          />
          <path
            d="M956 254 C 890 256, 862 258, 826 260"
            stroke="#c9c5bc"
            strokeWidth="1.6"
            strokeDasharray="4 6"
          />
          <path
            d="M892 418 C 846 392, 834 360, 812 338"
            stroke="#c9c5bc"
            strokeWidth="1.6"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Orbiting Tool / AI Badges */}
        {ORBIT_BADGES.map((badge) => (
          <button
            key={badge.id}
            type="button"
            className={`slt-orbit-badge ${badge.modifier}${
              activeBadgeId === badge.id ? ' is-active' : ''
            }`}
            onClick={() => setActiveBadgeId(badge.id)}
            title={`Inspect ${badge.name}`}
            aria-label={`Select ${badge.name} source`}
          >
            {badge.label}
          </button>
        ))}

        {/* Overlapping White Monospace Ops Agent Bubble */}
        <div className="slt-hub-bubble slt-hub-bubble--agent" role="status" aria-live="polite">
          <div className="slt-hub-bubble-head">
            <span>Ops Agent</span>
            <span className="slt-source-chip">{currentBadge.source}</span>
          </div>
          <div>{currentBadge.reply}</div>
        </div>

        {/* Central Acme HQ Card */}
        <div className="slt-acme-card">
          <div className="slt-acme-cover">
            <div className="slt-acme-brand">
              <SlateEmblem size={20} />
              <span>Acme HQ</span>
            </div>
            <div className="slt-acme-tabs" role="tablist" aria-label="Team views">
              {HUB_TAB_KEYS.map((key) => {
                const tab = HUB_TABS[key]
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === key}
                    className={`slt-acme-tab${activeTab === key ? ' is-active' : ''}`}
                    onClick={() => setActiveTab(key)}
                  >
                    <span aria-hidden="true">{tab.symbol}</span>
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="slt-acme-body">
            <div className="slt-acme-table-head">
              <span className="slt-acme-table-title">
                <span aria-hidden="true">Aa</span>
                <span>Tasks</span>
              </span>
              <FilterIcon size={15} />
            </div>

            <div className="slt-acme-rows">
              {currentTab.rows.map((row) => (
                <div key={row.title} className="slt-acme-row">
                  <span className="slt-acme-row-title">{row.title}</span>
                  <span className="slt-acme-row-owner">{row.owner}</span>
                  <span className={`slt-status-pill slt-status-pill--${row.tone}`}>
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Overlapping Warm Stone Human Comment Bubble */}
        <div className="slt-hub-bubble slt-hub-bubble--human">
          <div className="slt-hub-bubble-head">
            <span>{currentTab.commentAuthor}</span>
          </div>
          <div>{currentTab.comment}</div>
        </div>

        {/* Pause / Resume Orbit Animation Button */}
        <button
          type="button"
          className="slt-hub-pause"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Resume floating animations' : 'Pause floating animations'}
          title={paused ? 'Resume' : 'Pause'}
        >
          {paused ? <PlayIcon size={15} /> : <PauseIcon size={15} />}
        </button>
      </div>
    </section>
  )
}

export function BlockPlaygroundSection() {
  const [activeId, setActiveId] = useState('docs')
  const active =
    PLAYGROUND_TABS.find((tab) => tab.id === activeId) || PLAYGROUND_TABS[0]

  return (
    <section id="workflows" className="slt-playground-band">
      <div className="slt-playground-inner" style={{ textAlign: 'center' }}>
        <div className="slt-section-head">
          <h2 className="slt-section-title">One canvas, every building block.</h2>
          <p className="slt-section-sub">
            Switch views instantly — every page, wiki, roadmap, and agent prompt shares
            the same structured layer.
          </p>
        </div>

        <div className="slt-playground-tabs" role="tablist" aria-label="Workspace modes">
          {PLAYGROUND_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeId === tab.id}
              className={`slt-playground-tab${activeId === tab.id ? ' is-active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="slt-playground-card">
          <div>
            <h3>{active.heading}</h3>
            <p>{active.description}</p>
            <span className="slt-btn slt-btn--stone slt-btn--sm">
              <LayersIcon size={14} />
              <span>{active.label} block preview</span>
            </span>
          </div>

          <div className="slt-code-lines">
            {active.lines.map((line) => (
              <div key={line.cmd} className="slt-code-line">
                <span className="slt-code-cmd">{line.cmd}</span>
                <span>{line.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function PricingSection() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="slt-section" style={{ textAlign: 'center' }}>
      <div className="slt-section-head">
        <h2 className="slt-section-title">Simple pricing for calm teams.</h2>
        <p className="slt-section-sub">
          Start free with your onboarded agent, then upgrade as your teamspaces grow.
        </p>

        <div className="slt-billing-toggle" role="group" aria-label="Billing interval">
          <button
            type="button"
            className={`slt-billing-btn${!annual ? ' is-active' : ''}`}
            onClick={() => setAnnual(false)}
          >
            Monthly
          </button>
          <button
            type="button"
            className={`slt-billing-btn${annual ? ' is-active' : ''}`}
            onClick={() => setAnnual(true)}
          >
            <span>Annual</span>
            <span className="slt-save-pill">-20%</span>
          </button>
        </div>
      </div>

      <div className="slt-pricing-grid">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={`slt-price-card${tier.featured ? ' slt-price-card--featured' : ''}`}
          >
            <div className="slt-price-tier">
              <span>{tier.name}</span>
              {tier.badge ? <span className="slt-popular-tag">{tier.badge}</span> : null}
            </div>

            <div className="slt-price-amount">
              <span className="slt-price-num">
                {annual ? tier.annual : tier.monthly}
              </span>
              <span className="slt-price-unit">{tier.unit}</span>
            </div>

            <p className="slt-price-desc">{tier.description}</p>

            <ul className="slt-price-features">
              {tier.features.map((feature) => (
                <li key={feature}>
                  <CheckIcon size={16} className="slt-price-check" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`slt-btn ${tier.featured ? 'slt-btn--dark' : 'slt-btn--stone'}`}
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export function SlateFooter() {
  return (
    <footer className="slt-footer">
      <div className="slt-footer-inner">
        <div className="slt-footer-brand">
          <div className="slt-footer-brand-row">
            <SlateEmblem size={26} />
            <span>Slate</span>
          </div>
          <p className="slt-footer-tagline">
            A calm modular workspace where your docs, projects, and AI agents share one
            structured brain.
          </p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.heading} className="slt-footer-col">
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((label) => (
                <li key={label}>
                  <a href="#top">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="slt-footer-bottom">
        <span>© {new Date().getFullYear()} Slate Workspace · Tracky</span>
        <span>Built with Inter &amp; JetBrains Mono</span>
      </div>
    </footer>
  )
}
