import { useState } from 'react'
import {
  CheckIcon,
  DocIcon,
  PlusIcon,
  SearchIcon,
  SkyCloudsBackdrop,
  SlateEmblem,
  SparkleIcon,
  UnderlineSvg,
} from './SlateIcons'
import {
  BlockPlaygroundSection,
  ContextHubSection,
  PricingSection,
  SlateFooter,
} from './sections/SlateSections'
import { SlateShowcaseDeck } from './SlateShowcaseDeck'
import { HERO_PAGES, TRUSTED_LOGOS } from './data/workspaceData'
import './styles/slate.css'

const AVATARS = [
  { initials: 'M', bg: '#2383e2' },
  { initials: 'A', bg: '#169873' },
  { initials: 'C', bg: '#d95d39' },
]

function buildInitialTasks() {
  return HERO_PAGES.reduce((acc, page) => {
    acc[page.id] = page.tasks
    return acc
  }, {})
}

export function SlateWorkspace({
  eyebrow = '',
  headlineBefore = 'A ',
  headlineAccent = 'shared brain',
  headlineAfter = ' for your team and agents.',
  subtitle = "Slate turns your team's knowledge into the structured context your AI is missing.",
  primaryCta = 'Get Slate free',
  secondaryCta = 'Request a demo',
}) {
  const [activePageId, setActivePageId] = useState(HERO_PAGES[0].id)
  const [searchQuery, setSearchQuery] = useState('')
  const [tasksByPage, setTasksByPage] = useState(buildInitialTasks)
  const [draftTask, setDraftTask] = useState('')

  const activePage =
    HERO_PAGES.find((page) => page.id === activePageId) || HERO_PAGES[0]
  const activeTasks = tasksByPage[activePage.id] || []
  const completedCount = activeTasks.filter((task) => task.done).length
  const totalCount = activeTasks.length
  const progressPct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  const filteredPages = HERO_PAGES.filter((page) =>
    page.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  )

  const toggleTask = (taskId) => {
    setTasksByPage((prev) => ({
      ...prev,
      [activePage.id]: prev[activePage.id].map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      ),
    }))
  }

  const handleAddTask = (event) => {
    event.preventDefault()
    const clean = draftTask.trim()
    if (!clean) return
    setTasksByPage((prev) => ({
      ...prev,
      [activePage.id]: [
        ...prev[activePage.id],
        { id: `custom-${Date.now()}`, label: clean, tag: 'New', done: false },
      ],
    }))
    setDraftTask('')
  }

  return (
    <div id="top" className="slt-page">
      {/* 1. Iconic 3-Column Centered Navbar */}
      <header className="slt-nav-wrap">
        <nav className="slt-nav" aria-label="Primary navigation">
          <div className="slt-nav-group slt-nav-group--left">
            <a href="#context-hub" className="slt-nav-link">
              Product
            </a>
            <a href="#workflows" className="slt-nav-link">
              Workflows
            </a>
            <a href="#enterprise" className="slt-nav-link">
              Enterprise
            </a>
            <a href="#pricing" className="slt-nav-link">
              Resources
            </a>
          </div>

          <a href="#top" className="slt-nav-brand" aria-label="Slate Workspace home">
            <SlateEmblem size={28} />
          </a>

          <div className="slt-nav-group slt-nav-group--right">
            <a href="#pricing" className="slt-nav-link">
              Pricing
            </a>
            <a href="#pricing" className="slt-nav-link">
              Request demo
            </a>
            <a href="#pricing" className="slt-btn slt-btn--dark slt-btn--sm">
              Try Slate
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* 2. Monumental Centered Hero + Sky Cloud Dual Windows */}
        <section className="slt-hero">
          <div className="slt-hero-inner">
            {eyebrow ? (
              <div className="slt-eyebrow">
                <span className="slt-eyebrow-dot" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>
            ) : null}

            <h1 className="slt-hero-title">
              {headlineBefore}
              <span className="slt-hero-underline">
                {headlineAccent}
                <UnderlineSvg className="slt-hero-underline-svg" />
              </span>
              {headlineAfter}
            </h1>

            <p className="slt-hero-subtitle">{subtitle}</p>

            <div className="slt-hero-actions">
              <a href="#pricing" className="slt-btn slt-btn--dark slt-btn--lg">
                {primaryCta}
              </a>
              <a href="#context-hub" className="slt-btn slt-btn--stone slt-btn--lg">
                {secondaryCta}
              </a>
            </div>
          </div>

          {/* Pastel Sky / Cloud Showcase Frame */}
          <div className="slt-stage-wrap">
            <div className="slt-stage">
              <SkyCloudsBackdrop />

              <div className="slt-dual-windows">
                {/* Left Workspace Window */}
                <div className="slt-win slt-win--workspace">
                  <aside className="slt-win-sidebar">
                    <div className="slt-win-dots" aria-hidden="true">
                      <span className="slt-win-dot slt-win-dot--red" />
                      <span className="slt-win-dot slt-win-dot--amber" />
                      <span className="slt-win-dot slt-win-dot--green" />
                    </div>

                    <label className="slt-win-search">
                      <SearchIcon size={13} />
                      <span className="slt-sr-only">Search workspace pages</span>
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        placeholder="Search or ask"
                      />
                    </label>

                    <div className="slt-sidebar-label">Teamspaces</div>
                    <div className="slt-page-list">
                      {filteredPages.map((page) => {
                        const pageTasks = tasksByPage[page.id] || []
                        const done = pageTasks.filter((t) => t.done).length
                        return (
                          <button
                            key={page.id}
                            type="button"
                            className={`slt-page-btn${
                              page.id === activePage.id ? ' is-active' : ''
                            }`}
                            onClick={() => setActivePageId(page.id)}
                          >
                            <DocIcon size={14} />
                            <span>{page.title}</span>
                            <span className="slt-page-btn-meta">
                              {done}/{pageTasks.length}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="slt-sidebar-footer">
                      <div className="slt-avatar-stack" aria-label="Collaborators">
                        {AVATARS.map((person) => (
                          <span
                            key={person.initials}
                            className="slt-avatar"
                            style={{ backgroundColor: person.bg }}
                          >
                            {person.initials}
                          </span>
                        ))}
                      </div>
                      <span className="slt-presence-label">3 active</span>
                    </div>
                  </aside>

                  <div className="slt-doc">
                    <div className="slt-doc-topbar">
                      <span className="slt-doc-crumb">
                        <DocIcon size={13} />
                        <span>{activePage.crumb}</span>
                      </span>
                      <span>
                        {completedCount}/{totalCount} done
                      </span>
                    </div>

                    <div className="slt-doc-cover" aria-hidden="true" />

                    <div className="slt-doc-body">
                      <div className="slt-doc-badge">
                        <DocIcon size={22} />
                      </div>
                      <h2 className="slt-doc-title">{activePage.title}</h2>
                      <p className="slt-doc-summary">{activePage.summary}</p>

                      <div className="slt-task-list">
                        {activeTasks.map((task) => (
                          <button
                            key={task.id}
                            type="button"
                            className={`slt-task-item${task.done ? ' is-done' : ''}`}
                            onClick={() => toggleTask(task.id)}
                            aria-pressed={task.done}
                          >
                            <span className="slt-checkbox" aria-hidden="true">
                              {task.done ? <CheckIcon size={11} /> : null}
                            </span>
                            <span className="slt-task-text">{task.label}</span>
                            <span className="slt-task-tag">{task.tag}</span>
                          </button>
                        ))}
                      </div>

                      <form className="slt-add-block" onSubmit={handleAddTask}>
                        <PlusIcon size={14} />
                        <input
                          type="text"
                          value={draftTask}
                          onChange={(event) => setDraftTask(event.target.value)}
                          placeholder="+ Add a block task…"
                          aria-label="Add a block task"
                        />
                        <button type="submit" className="slt-add-block-btn">
                          Add
                        </button>
                      </form>
                    </div>
                  </div>
                </div>

                {/* Right Floating AI Agent Window */}
                <aside className="slt-win slt-win--agent" aria-label="Synced AI agent">
                  <div className="slt-agent-head">
                    <div className="slt-agent-title-wrap">
                      <span className="slt-agent-orb">
                        <SparkleIcon size={15} />
                      </span>
                      <span className="slt-agent-name">Slate Agent</span>
                    </div>
                    <span className="slt-agent-status">
                      Synced · {completedCount}/{totalCount} completed
                    </span>
                  </div>

                  <div className="slt-agent-bubble slt-agent-bubble--user">
                    {activePage.prompt}
                  </div>

                  <div className="slt-agent-bubble slt-agent-bubble--bot">
                    <div>
                      <strong>{activePage.title}:</strong> {activePage.agentNote}
                    </div>
                    <div className="slt-agent-meter" aria-hidden="true">
                      <div
                        className="slt-agent-meter-fill"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="slt-agent-chips">
                    {HERO_PAGES.map((page) => (
                      <button
                        key={page.id}
                        type="button"
                        className={`slt-agent-chip${
                          page.id === activePage.id ? ' is-active' : ''
                        }`}
                        onClick={() => setActivePageId(page.id)}
                      >
                        {page.title}
                      </button>
                    ))}
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Trusted Logo Strip */}
        <section className="slt-logos" aria-label="Trusted teams">
          <p className="slt-logos-label">Trusted by teams building with agents</p>
          <div className="slt-logos-row">
            {TRUSTED_LOGOS.map((logo) => (
              <span key={logo.name} className="slt-logo-word">
                <span
                  className={`slt-logo-mark${
                    logo.variant === 'circle'
                      ? ' slt-logo-mark--circle'
                      : logo.variant === 'diamond'
                        ? ' slt-logo-mark--diamond'
                        : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{logo.name}</span>
              </span>
            ))}
          </div>
        </section>

        {/* 4. Context Hub */}
        <ContextHubSection />

        {/* 5. Overlapping Colorful Teamspace Deck */}
        <SlateShowcaseDeck />

        {/* 6. Block Playground */}
        <BlockPlaygroundSection />

        {/* 7. Pricing */}
        <PricingSection />
      </main>

      {/* 8. Multi-Column Notion-Style Footer */}
      <SlateFooter />
    </div>
  )
}
