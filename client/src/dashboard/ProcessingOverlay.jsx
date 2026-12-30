import { CheckCircleIcon, SparkleIcon } from '../shared/BrandIcons'
import { MONTH_NAMES } from './utils/calendarParser'

const STEPS = [
  { id: 1, label: 'Understanding your instruction' },
  { id: 2, label: 'Routing to Boss’s Calendar' },
  { id: 3, label: 'Applying live update' },
]

export function ProcessingOverlay({ active, stage, parsedRequest }) {
  if (!active || !parsedRequest) return null

  const shortMonth = MONTH_NAMES[parsedRequest.monthIndex].slice(0, 3).toUpperCase()
  const progress = stage === 1 ? 32 : stage === 2 ? 68 : 100
  const heading =
    stage === 1
      ? 'Snegithan is reading your request'
      : stage === 2
        ? 'Destination: Boss’s Calendar'
        : 'Updating your schedule live…'

  return (
    <div
      className="trn-overlay"
      role="status"
      aria-live="polite"
      aria-label="AI is processing your calendar request"
    >
      <div className="trn-card">
        {/* Live Routing Beam: Snegithan -> Calendar Day Tile */}
        <div className="trn-portal">
          <div className="trn-node trn-node--ai">
            <SparkleIcon size={20} />
          </div>

          <div className="trn-beam" aria-hidden="true">
            <span className="trn-beam-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className={`trn-day-tile${stage >= 2 ? ' is-lit' : ''}`}>
            <span className="trn-day-month">{shortMonth}</span>
            <span className="trn-day-num">{parsedRequest.day}</span>
          </div>
        </div>

        <h2 className="trn-stage-title">{heading}</h2>

        <div className="trn-preview-event">
          <span className="trn-preview-label">
            {parsedRequest.action === 'remove' ? 'Clearing' : parsedRequest.title}
          </span>
          <span className="trn-preview-date">
            {parsedRequest.readableDate} · {parsedRequest.time}
          </span>
        </div>

        <div className="trn-steps">
          {STEPS.map((step) => {
            const done = stage > step.id
            const current = stage === step.id

            return (
              <div
                key={step.id}
                className={`trn-step${done ? ' is-done' : ''}${
                  current ? ' is-active' : ''
                }`}
              >
                <span className="trn-step-dot" aria-hidden="true">
                  {done ? <CheckCircleIcon size={14} /> : step.id}
                </span>
                <span>{step.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
