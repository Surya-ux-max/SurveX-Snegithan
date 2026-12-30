import { useMemo, useState } from 'react'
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
  events,
  selectedDateKey,
  onSelectDateKey,
  lastAiUpdate,
  onDismissToast,
  onSubmitCommand,
  busy,
}) {
  const [followUp, setFollowUp] = useState('')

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

  const handleFollowUp = (text) => {
    onSubmitCommand(text)
    setFollowUp('')
  }

  return (
    <section className="cal-view" aria-labelledby="boss-calendar-heading">
      <div className="cal-header-card">
        <div className="cal-title-block">
          <h1 id="boss-calendar-heading">Boss&apos;s Calendar</h1>
          <p>Live schedule synced with Snegithan AI.</p>
        </div>

        <div className="cal-nav-controls">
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

      {lastAiUpdate ? (
        <div className="cal-toast" role="status" aria-live="polite">
          <div className="cal-toast-main">
            <span className="cal-toast-tag">
              <SparkleIcon size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
              AI Updated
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
          {WEEKDAYS.map((dayName) => (
            <div key={dayName} className="cal-weekday">
              {dayName}
            </div>
          ))}
        </div>

        <div className="cal-grid">
          {cells.map((cell) => {
            const key = toDateKey(cell.year, cell.monthIndex, cell.day)
            const dayEvents = eventsByDate[key] || []
            const isAiUpdated = lastAiUpdate && lastAiUpdate.dateKey === key
            const isSelected = selectedDateKey === key

            return (
              <button
                key={key}
                type="button"
                className={`cal-cell${cell.outside ? ' is-outside' : ''}${
                  isSelected ? ' is-selected' : ''
                }${isAiUpdated ? ' is-ai-updated' : ''}`}
                onClick={() => onSelectDateKey(key)}
                aria-label={`${formatReadableDate(
                  cell.year,
                  cell.monthIndex,
                  cell.day
                )}, ${dayEvents.length} events`}
              >
                <span className="cal-day-num">{cell.day}</span>
                <div className="cal-events">
                  {dayEvents.map((ev) => (
                    <span
                      key={ev.id}
                      className={`cal-event-pill cal-event-pill--${ev.tone}${
                        lastAiUpdate && lastAiUpdate.id === ev.id ? ' is-ai-new' : ''
                      }`}
                    >
                      {ev.title}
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
              <span>No events scheduled on this day yet.</span>
            ) : (
              selectedEvents.map((ev) => (
                <div key={ev.id} className="cal-inspector-item">
                  <span>{ev.title}</span>
                  <span className="cal-inspector-time">
                    {ev.source === 'ai' ? 'AI · ' : ''}
                    {ev.time}
                  </span>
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
