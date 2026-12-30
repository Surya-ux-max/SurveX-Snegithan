import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarIcon, ChevronRightIcon, SparkleIcon, UnderlineSvg } from '../shared/BrandIcons'
import { CommandComposer } from './components/CommandComposer'
import { SAMPLE_PROMPTS } from './utils/initialEvents'
import { formatReadableDate } from './utils/calendarParser'

export function SchedulerView({
  inputValue,
  onInputChange,
  onSubmit,
  busy,
  events,
}) {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Snegithan · Scheduler'
  }, [])

  // Surface the next upcoming event as a live frosted context bar
  const nextEvent = [...events]
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
    .find((ev) => ev.dateKey >= '2027-01-01') || events[0]

  return (
    <section className="sch-view" aria-labelledby="snegithan-heading">
      <div className="sch-hero">
        <div className="sch-eyebrow">
          <SparkleIcon size={14} />
          <span>AI Scheduler · Synced live</span>
        </div>

        <h1 id="snegithan-heading" className="sch-title">
          <span className="sch-title-accent">
            Snegithan
            <UnderlineSvg className="sch-underline-svg" />
          </span>
        </h1>

        <p className="sch-subtitle">
          Type or speak any schedule change — Snegithan reads your intent, opens
          Boss&apos;s Calendar, and updates it live.
        </p>
      </div>

      <CommandComposer
        value={inputValue}
        onChange={onInputChange}
        onSubmit={onSubmit}
        disabled={busy}
      />

      <div className="sch-chips" aria-label="Example prompts">
        {SAMPLE_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="sch-chip"
            disabled={busy}
            onClick={() => onSubmit(prompt)}
          >
            <CalendarIcon size={13} />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {nextEvent ? (
        <button
          type="button"
          className="sch-context-strip"
          onClick={() => navigate('/dashboard/calendar')}
        >
          <span className="sch-context-badge">Next up</span>
          <span className="sch-context-title">{nextEvent.title}</span>
          <span className="sch-context-date">
            {formatReadableDate(nextEvent.year, nextEvent.monthIndex, nextEvent.day)}
            {' · '}
            {nextEvent.time}
          </span>
          <ChevronRightIcon size={15} className="sch-context-arrow" />
        </button>
      ) : null}
    </section>
  )
}
