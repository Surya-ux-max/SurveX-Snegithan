import {
  CalendarIcon,
  ClockIcon,
  CloseIcon,
  HomeIcon,
  PlusIcon,
  SidebarToggleIcon,
  SnegithanMark,
  SparkleIcon,
} from '../../shared/BrandIcons'

export function Sidebar({
  activeView,
  onSelectView,
  onNewPrompt,
  onBackHome,
  history,
  onSelectHistory,
  eventCount,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const showLabels = !collapsed || mobileOpen

  const handleNav = (view) => {
    onSelectView(view)
    onCloseMobile()
  }

  return (
    <>
      <div
        className={`dash-backdrop${mobileOpen ? ' is-visible' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        className={`dash-sidebar${collapsed ? ' is-collapsed' : ''}${
          mobileOpen ? ' is-mobile-open' : ''
        }`}
        aria-label="Snegithan navigation"
      >
        <div className="dash-sidebar-head">
          <button
            type="button"
            className="dash-brand-btn"
            onClick={() => {
              if (mobileOpen) {
                onCloseMobile()
              } else {
                onToggleCollapse()
              }
            }}
            title={collapsed ? 'Expand menu' : 'Snegithan menu'}
            aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
          >
            <SnegithanMark size={34} />
            {showLabels ? <span className="dash-brand-name">Snegithan</span> : null}
          </button>

          {showLabels ? (
            <button
              type="button"
              className="dash-icon-btn dash-desktop-collapse"
              onClick={onToggleCollapse}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <SidebarToggleIcon size={17} />
            </button>
          ) : null}

          {mobileOpen ? (
            <button
              type="button"
              className="dash-icon-btn"
              onClick={onCloseMobile}
              aria-label="Close menu"
            >
              <CloseIcon size={17} />
            </button>
          ) : null}
        </div>

        <button
          type="button"
          className="dash-new-btn"
          onClick={() => {
            onNewPrompt()
            onCloseMobile()
          }}
          title="New schedule request"
        >
          <PlusIcon size={16} />
          {showLabels ? <span>New request</span> : null}
        </button>

        <nav className="dash-nav-list" aria-label="Dashboard views">
          <button
            type="button"
            className={`dash-nav-item${activeView === 'scheduler' ? ' is-active' : ''}`}
            onClick={() => handleNav('scheduler')}
            title="Scheduler"
          >
            <SparkleIcon size={17} />
            {showLabels ? <span>Scheduler</span> : null}
          </button>

          <button
            type="button"
            className={`dash-nav-item${activeView === 'calendar' ? ' is-active' : ''}`}
            onClick={() => handleNav('calendar')}
            title="Boss's Calendar"
          >
            <CalendarIcon size={17} />
            {showLabels ? (
              <>
                <span>Boss&apos;s Calendar</span>
                <span className="dash-nav-badge">{eventCount}</span>
              </>
            ) : null}
          </button>
        </nav>

        {showLabels ? (
          <div className="dash-history-section">
            <div className="dash-history-label">Recent</div>
            {history.map((item) => (
              <button
                key={item.id}
                type="button"
                className="dash-history-item"
                onClick={() => {
                  onSelectHistory(item)
                  onCloseMobile()
                }}
              >
                <ClockIcon size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                <span className="dash-history-text">{item.prompt}</span>
              </button>
            ))}
          </div>
        ) : null}

        <div className="dash-sidebar-foot">
          <button
            type="button"
            className="dash-nav-item"
            onClick={() => {
              onBackHome()
              onCloseMobile()
            }}
            title="Welcome Home"
          >
            <HomeIcon size={17} />
            {showLabels ? <span>Welcome Home</span> : null}
          </button>
        </div>
      </aside>
    </>
  )
}
