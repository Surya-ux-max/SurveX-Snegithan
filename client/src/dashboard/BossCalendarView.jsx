import { useEffect, useMemo, useState } from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  SparkleIcon,
} from '../shared/BrandIcons'
import { CommandComposer } from './components/CommandComposer'
import { MONTH_NAMES, formatReadableDate, toDateKey } from './utils/calendarParser'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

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
  onDeleteEvent,
  liveTarget,
  lastAiUpdate,
  onDismissToast,
  onSubmitCommand,
  busy,
}) {
  const [followUp, setFollowUp] = useState('')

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

  const selectedEvents = eventsByDate[selectedDateKey] || []

  const selectedLabel = useMemo(() => {
    if (!selectedDateKey) return `${MONTH_NAMES[monthIndex]} ${year}`
    const [y, m, d] = selectedDateKey.split('-').map(Number)
    return formatReadableDate(y, m - 1, d)
  }, [selectedDateKey, monthIndex, year])

  const handleFollowUp = (text, inputMode) => {
    onSubmitCommand(text, inputMode)
    setFollowUp('')
  }

  return (
    <section className="cal-view" aria-labelledby="boss-calendar-heading">
      <div className="cal-header-card">
        <div className="cal-title-block">
          <h1 id="boss-calendar-heading">Boss&apos;s Calendar</h1>
        </div>

        <div className="cal-nav-controls">
          <button
            type="button"
            className="cal-today-btn"
            onClick={() => onJumpToMonth(2027, 0)}
          >
            Jan 2027
          </button>
          <button
            type="button"
            className="cal-ctrl-btn"
            onClick={() => onChangeMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeftIcon size={17} />
          </button>
          <span className="cal-month-label">
            {MONTH_NAMES[monthIndex]} {year}
          </span>
          <button
            type="button"
            className="cal-ctrl-btn"
            onClick={() => onChangeMonth(1)}
            aria-label="Next month"
          >
            <ChevronRightIcon size={17} />
          </button>
        </div>
      </div>

      {/* Live status pill — appears immediately as the cell updates right in front of Boss */}
      {liveTarget && liveTarget.phase === 'targeting' ? (
        <div className="cal-toast cal-toast--live" role="status" aria-live="polite">
          <div className="cal-toast-main">
            <span className="cal-live-spinner" aria-hidden="true" />
            <span>
              {liveTarget.parsed.action === 'remove' ? 'Clearing' : 'Updating'}{' '}
              <strong>{liveTarget.parsed.readableDate}</strong>…
            </span>
          </div>
        </div>
      ) : lastAiUpdate ? (
        <div className="cal-toast" role="status" aria-live="polite">
          <div className="cal-toast-main">
            <span className="cal-toast-tag">
              <SparkleIcon size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
              Updated
            </span>
            <span>
              {lastAiUpdate.action === 'remove' ? 'Cleared' : 'Marked'}{' '}
              <strong>{lastAiUpdate.readableDate}</strong>{' '}
              {lastAiUpdate.action === 'remove' ? 'events' : `as “${lastAiUpdate.title}”`}.
            </span>
          </div>
          <button
            type="button"
            className="dash-icon-btn"
            onClick={onDismissToast}
            aria-label="Dismiss update banner"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      ) : null}

      <div className="cal-board">
        <div className="cal-weekdays" aria-hidden="true">
          {WEEKDAYS.map((dayName, idx) => (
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
                }${isSelected ? ' is-selected' : ''}${
                  isTargeting ? ' is-ai-targeting' : ''
                }${isAiUpdated ? ' is-ai-updated' : ''}`}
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

                <div className="cal-events">
                  {isTargeting && liveTarget.parsed.action !== 'remove' ? (
                    <span className="cal-event-skeleton" aria-hidden="true">
                      <span className="cal-skeleton-bar" />
                    </span>
                  ) : null}

                  {dayEvents.map((ev) => (
                    <span
                      key={ev.id}
                      className={`cal-event-pill cal-event-pill--${ev.tone}${
                        lastAiUpdate && lastAiUpdate.id === ev.id ? ' is-ai-new' : ''
                      }`}
                    >
                      {ev.source === 'ai' ? (
                        <SparkleIcon size={10} className="cal-pill-spark" />
                      ) : null}
                      <span className="cal-pill-text">{ev.title}</span>
                    </span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="cal-bottom">
        <div className="cal-inspector">
          <div className="cal-inspector-date">{selectedLabel}</div>
          <div className="cal-inspector-list">
            {selectedEvents.length === 0 ? (
              <span className="cal-empty">No events scheduled on this day yet.</span>
            ) : (
              selectedEvents.map((ev) => (
                <div key={ev.id} className="cal-inspector-item">
                  <div className="cal-inspector-meta">
                    <span className={`cal-inspector-dot cal-dot--${ev.tone}`} />
                    <span className="cal-inspector-name">{ev.title}</span>
                  </div>
                  <div className="cal-inspector-actions">
                    <span className="cal-inspector-time">
                      {ev.source === 'ai' ? 'AI · ' : ''}
                      {ev.time}
                    </span>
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
                </div>
              ))
            )}
          </div>
        </div>

        <CommandComposer
          value={followUp}
          onChange={setFollowUp}
          onSubmit={handleFollowUp}
          placeholder='Update another day — e.g. "Schedule sync on Jan 9 at 3pm"'
          disabled={busy}
          compact
        />
      </div>
    </section>
  )
}
