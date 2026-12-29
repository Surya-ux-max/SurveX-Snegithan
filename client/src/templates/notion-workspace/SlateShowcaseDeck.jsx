import { useRef, useState } from 'react'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FilterIcon,
  HomeIcon,
  InboxIcon,
  SearchIcon,
  SidebarIcon,
} from './SlateIcons'
import { DECK_CARDS } from './data/workspaceData'

export function SlateShowcaseDeck() {
  const [activeIndex, setActiveIndex] = useState(0)
  const trackRef = useRef(null)

  const scrollToIndex = (index) => {
    const clamped = Math.max(0, Math.min(DECK_CARDS.length - 1, index))
    setActiveIndex(clamped)
    const track = trackRef.current
    if (!track) return
    const targetCard = track.children[clamped]
    if (targetCard && typeof targetCard.scrollIntoView === 'function') {
      targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  const activeCard = DECK_CARDS[activeIndex]

  return (
    <section id="enterprise" className="slt-deck-section">
      <div className="slt-deck-header">
        <div className="slt-deck-title-wrap">
          <h2 className="slt-deck-title">
            The smartest teams already work this way.
          </h2>
          <a href="#pricing" className="slt-btn slt-btn--dark slt-btn--sm">
            How they work
          </a>
        </div>

        <div className="slt-deck-controls">
          <span className="slt-deck-readout" aria-live="polite">
            {activeIndex + 1}/{DECK_CARDS.length} · {activeCard.team}
          </span>
          <button
            type="button"
            className="slt-deck-arrow"
            onClick={() => scrollToIndex(activeIndex - 1)}
            aria-label="Previous teamspace"
          >
            <ArrowLeftIcon size={16} />
          </button>
          <button
            type="button"
            className="slt-deck-arrow"
            onClick={() => scrollToIndex(activeIndex + 1)}
            aria-label="Next teamspace"
          >
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="slt-deck-track" role="region" aria-label="Teamspace showcase">
        {DECK_CARDS.map((card, index) => (
          <button
            key={card.id}
            type="button"
            className={`slt-deck-card ${card.themeClass}${
              index === activeIndex ? ' is-active' : ''
            }`}
            onClick={() => scrollToIndex(index)}
            aria-pressed={index === activeIndex}
          >
            <div className="slt-deck-card-head">
              <span className="slt-deck-team">{card.team}</span>
              <span className="slt-deck-role">{card.role}</span>
            </div>

            <div className="slt-mini-sidebar">
              <div className="slt-mini-top">
                <div className="slt-win-dots" aria-hidden="true">
                  <span className="slt-win-dot slt-win-dot--red" />
                  <span className="slt-win-dot slt-win-dot--amber" />
                  <span className="slt-win-dot slt-win-dot--green" />
                </div>
                <div className="slt-mini-tools" aria-hidden="true">
                  <SidebarIcon size={13} />
                  <InboxIcon size={13} />
                </div>
              </div>

              <div className="slt-mini-search">
                <SearchIcon size={12} />
                <span>Search or ask</span>
              </div>

              <div className="slt-mini-home-row">
                <span className="slt-mini-home-pill">
                  <HomeIcon size={12} />
                  <span>Home</span>
                </span>
                <FilterIcon size={13} />
              </div>

              <div>
                <div className="slt-mini-group-title">Favorites</div>
                <div className="slt-mini-list">
                  {card.favorites.map((fav) => (
                    <span key={fav}>{fav}</span>
                  ))}
                </div>
              </div>

              <div>
                <div className="slt-mini-group-title">Agents</div>
                <div className="slt-mini-list">
                  {card.agents.map((agent) => (
                    <div key={agent.name} className="slt-mini-agent-row">
                      <span
                        className="slt-mini-agent-dot"
                        style={{ backgroundColor: agent.bg }}
                      >
                        {agent.initials}
                      </span>
                      <span>{agent.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="slt-mini-group-title">Teamspaces</div>
                <div className="slt-mini-list">
                  {card.spaces.map((space) => (
                    <span key={space}>{space}</span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
