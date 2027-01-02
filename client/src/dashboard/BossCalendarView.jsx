import { useEffect, useMemo, useState } from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  PlusIcon,
  SparkleIcon,
} from '../shared/BrandIcons'
import { CommandComposer } from './components/CommandComposer'
import { MONTH_NAMES, formatReadableDate, toDateKey } from './utils/calendarParser'

const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAYS_FULL = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

const TODAY_KEY = '2027-01-02'

function buildMonthGrid(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const prevMonthDays = new Date(year, monthIndex, 0).getDate()

  const cells = []

  for (let i = firstDay - 1; i >= 0; i -= 1) {
    const day = prevMonthDays - i
    const prevDate = new Date(year, monthIndex - 1, day)
    cells.push({
      year: prevDate.getFullYear(),
      monthIndex: prevDate.getMonth(),
      day,
      outside: true,
    })
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ year, monthIndex, day, outside: false })
  }

  while (cells.length % 7 !== 0) {
    const nextDay = cells.length - (firstDay + daysInMonth) + 1
    const nextDate = new Date(year, monthIndex + 1, nextDay)
    cells.push({
      year: nextDate.getFullYear(),
      monthIndex: nextDate.getMonth(),
      day: nextDay,
      outside: true,
    })
  }

  return cells
}

export function BossCalendarView({
  year,
  monthIndex,
  onChangeMonth,
  onJumpToMonth,
  events,
  selectedDateKey,
  onSelectDateKey,
  onAddManualEvent,
  onDeleteEvent,
  liveTarget,
  lastAiUpdate,
  onDismissToast,
  onSubmitCommand,
  busy,
}) {
  const [followUp, setFollowUp] = useState('')
  const [quickTitle, setQuickTitle] = useState('')

  useEffect(() => {
    document.title = "Boss's Calendar · Snegithan"
  }, [])

  const cells = useMemo(() => buildMonthGrid(year, monthIndex), [year, monthIndex])

  const eventsByDate = useMemo(() => {
    const map = {}
    events.forEach((ev) => {
      if (!map[ev.dateKey]) map[ev.dateKey] = []
      map[ev.dateKey].push(ev)
    })
    return map
  }, [events])

  const monthEventCount = useMemo(
    () =>
      events.filter((ev) => ev.year === year && ev.monthIndex === monthIndex).length,
    [events, year, monthIndex]
  )

  const selectedDateObj = useMemo(() => {
    const fallback = new Date(year, monthIndex, 1)
    if (!selectedDateKey) return fallback
    const [y, m, d] = selectedDateKey.split('-').map(Number)
    return new Date(y, m - 1, d)
  }, [selectedDateKey, year, monthIndex])

  const selectedEvents = eventsByDate[selectedDateKey] || []

  const upcomingEvents = useMemo(
    () =>
      [...events]
        .filter((ev) => ev.dateKey >= TODAY_KEY)
        .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
        .slice(0, 3),
    [events]
  )

  const handleFollowUp = (text, inputMode) => {
    onSubmitCommand(text, inputMode)
    setFollowUp('')
  }

  const handleQuickAdd = (event) => {
    event.preventDefault()
    const clean = quickTitle.trim()
    if (!clean || !onAddManualEvent) return
    onAddManualEvent(selectedDateKey || TODAY_KEY, clean)
    setQuickTitle('')
  }

  const isTodaySelected = selectedDateKey === TODAY_KEY

  return (
    <section className="cal-view" aria-labelledby="boss-calendar-heading">
      {/* Unified Frosted-Glass Calendar Workspace */}
      <div className="cal-shell">
        {/* Main Month Grid Pane */}
        <div className="cal-main-pane">
          <div className="cal-toolbar">
            <div className="cal-heading-group">
              <h1 id="boss-calendar-heading" className="cal-month-heading">
                <span className="cal-month-name">{MONTH_NAMES[monthIndex]}</span>{' '}
                <span className="cal-year-num">{year}</span>
              </h1>
              <span className="cal-count-pill">
                {monthEventCount} {monthEventCount === 1 ? 'event' : 'events'}
              </span>
            </div>

            <div className="cal-nav-controls">
              <button
                type="button"
                className="cal-today-btn"
                onClick={() => {
                  onJumpToMonth(2027, 0)
                  onSelectDateKey(TODAY_KEY)
                }}
              >
                Today
              </button>
              <div className="cal-arrow-group">
                <button
                  type="button"
                  className="cal-ctrl-btn"
                  onClick={() => onChangeMonth(-1)}
                  aria-label="Previous month"
                >
                  <ChevronLeftIcon size={16} />
                </button>
                <button
                  type="button"
                  className="cal-ctrl-btn"
                  onClick={() => onChangeMonth(1)}
                  aria-label="Next month"
                >
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Inline compact status indicator (subtle, never jumps layout harshly) */}
          <div className="cal-status-slot">
            {liveTarget && liveTarget.phase === 'targeting' ? (
              <div className="cal-status-bar is-live" role="status" aria-live="polite">
                <span className="cal-live-spinner" aria-hidden="true" />
                <span>
                  {liveTarget.parsed.action === 'remove' ? 'Clearing' : 'Updating'}{' '}
                  <strong>{liveTarget.parsed.readableDate}</strong>…
                </span>
              </div>
            ) : lastAiUpdate ? (
              <div className="cal-status-bar" role="status" aria-live="polite">
                <SparkleIcon size={12} className="cal-status-spark" />
                <span>
                  {lastAiUpdate.action === 'remove' ? 'Cleared' : 'Marked'}{' '}
                  <strong>{lastAiUpdate.readableDate}</strong>{' '}
                  {lastAiUpdate.action === 'remove'
                    ? 'events'
                    : `as “${lastAiUpdate.title}”`}
                </span>
                <button
                  type="button"
                  className="cal-status-close"
                  onClick={onDismissToast}
                  aria-label="Dismiss update status"
                >
                  <CloseIcon size={13} />
                </button>
              </div>
            ) : null}
          </div>

          <div className="cal-weekdays" aria-hidden="true">
            {WEEKDAYS_SHORT.map((dayName, idx) => (
              <div
                key={dayName}
                className={`cal-weekday${idx === 0 || idx === 6 ? ' is-weekend' : ''}`}
              >
                {dayName}
              </div>
            ))}
          </div>

          <div className="cal-grid">
            {cells.map((cell, idx) => {
              const key = toDateKey(cell.year, cell.monthIndex, cell.day)
              const dayEvents = eventsByDate[key] || []
              const isToday = key === TODAY_KEY
              const isTargeting =
                liveTarget &&
                liveTarget.phase === 'targeting' &&
                liveTarget.parsed.dateKey === key
              const isAiUpdated = lastAiUpdate && lastAiUpdate.dateKey === key
              const isSelected = selectedDateKey === key
              const isWeekend = idx % 7 === 0 || idx % 7 === 6

              return (
                <button
                  key={key}
                  type="button"
                  className={`cal-cell${cell.outside ? ' is-outside' : ''}${
                    isWeekend ? ' is-weekend' : ''
                  }${isToday ? ' is-today' : ''}${
                    isSelected ? ' is-selected' : ''
                  }${isTargeting ? ' is-ai-targeting' : ''}${
                    isAiUpdated ? ' is-ai-updated' : ''
                  }`}
                  onClick={() => onSelectDateKey(key)}
                  aria-label={`${formatReadableDate(
                    cell.year,
                    cell.monthIndex,
                    cell.day
                  )}, ${dayEvents.length} events`}
                >
                  <div className="cal-cell-head">
                    <span className="cal-day-num">{cell.day}</span>
                    {isTargeting ? (
                      <span className="cal-cell-beacon" aria-hidden="true" />
                    ) : null}
                  </div>

                  {/* Desktop/tablet clean accent-bar event strips */}
                  <div className="cal-events">
                    {isTargeting && liveTarget.parsed.action !== 'remove' ? (
                      <span className="cal-event-skeleton" aria-hidden="true">
                        <span className="cal-skeleton-bar" />
                      </span>
                    ) : null}

                    {dayEvents.slice(0, 3).map((ev) => (
                      <span
                        key={ev.id}
                        className={`cal-event-strip cal-strip--${ev.tone}${
                          lastAiUpdate && lastAiUpdate.id === ev.id ? ' is-ai-new' : ''
                        }`}
                      >
                        <span className="cal-strip-text">{ev.title}</span>
                      </span>
                    ))}
                    {dayEvents.length > 3 ? (
                      <span className="cal-more-count">+{dayEvents.length - 3} more</span>
                    ) : null}
                  </div>

                  {/* Mobile compact dot indicators */}
                  {dayEvents.length > 0 ? (
                    <div className="cal-dots" aria-hidden="true">
                      {dayEvents.slice(0, 3).map((ev) => (
                        <span key={ev.id} className={`cal-mini-dot cal-dot--${ev.tone}`} />
                      ))}
                    </div>
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Editorial Day Agenda Panel */}
        <aside className="cal-agenda-pane" aria-label="Selected day agenda">
          <div className="cal-agenda-hero">
            <div className="cal-agenda-weekday">
              <span>{WEEKDAYS_FULL[selectedDateObj.getDay()]}</span>
              {isTodaySelected ? <span className="cal-today-tag">Today</span> : null}
            </div>
            <div className="cal-agenda-day">{selectedDateObj.getDate()}</div>
            <div className="cal-agenda-month">
              {MONTH_NAMES[selectedDateObj.getMonth()]} {selectedDateObj.getFullYear()}
            </div>
          </div>

          <div className="cal-agenda-section">
            <div className="cal-agenda-label">Agenda</div>

            {selectedEvents.length === 0 ? (
              <div className="cal-agenda-empty">Clear day — nothing scheduled yet.</div>
            ) : (
              <div className="cal-agenda-list">
                {selectedEvents.map((ev) => (
                  <div key={ev.id} className="cal-agenda-item">
                    <span className={`cal-agenda-bar cal-dot--${ev.tone}`} />
                    <div className="cal-agenda-info">
                      <div className="cal-agenda-title">{ev.title}</div>
                      <div className="cal-agenda-meta">
                        <span>{ev.time}</span>
                        {ev.source === 'ai' ? (
                          <span className="cal-ai-chip">
                            <SparkleIcon size={10} />
                            AI
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cal-del-btn"
                      onClick={() => onDeleteEvent(ev.id)}
                      aria-label={`Remove ${ev.title}`}
                      title="Remove event"
                    >
                      <CloseIcon size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <form className="cal-quick-add" onSubmit={handleQuickAdd}>
              <PlusIcon size={14} className="cal-quick-icon" />
              <input
                type="text"
                value={quickTitle}
                onChange={(event) => setQuickTitle(event.target.value)}
                placeholder="Add event…"
                aria-label="Add event to selected day"
              />
            </form>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className="cal-agenda-section cal-agenda-upcoming">
              <div className="cal-agenda-label">Upcoming</div>
              <div className="cal-upcoming-list">
                {upcomingEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    className="cal-upcoming-row"
                    onClick={() => {
                      onJumpToMonth(ev.year, ev.monthIndex)
                      onSelectDateKey(ev.dateKey)
                    }}
                  >
                    <span className={`cal-mini-dot cal-dot--${ev.tone}`} />
                    <span className="cal-upcoming-title">{ev.title}</span>
                    <span className="cal-upcoming-date">
                      {MONTH_NAMES[ev.monthIndex].slice(0, 3)} {ev.day}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </div>

      {/* Centered Floating AI Voice/Text Dock */}
      <div className="cal-dock">
        <CommandComposer
          value={followUp}
          onChange={setFollowUp}
          onSubmit={handleFollowUp}
          placeholder='Update any day — e.g. "Schedule sync on Jan 9 at 3pm"'
          disabled={busy}
          compact
        />
      </div>
    </section>
  )
}
