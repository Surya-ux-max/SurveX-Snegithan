import { CheckCircleIcon, SparkleIcon } from '../shared/BrandIcons'

const STEPS = [
  { id: 1, label: 'Processing your instruction…' },
  { id: 2, label: 'Destination identified: Boss’s Calendar' },
  { id: 3, label: 'Transitioning & applying live update…' },
]

export function ProcessingOverlay({ active, stage, parsedRequest }) {
  if (!active || !parsedRequest) return null

  const progress = stage === 1 ? 34 : stage === 2 ? 70 : 100
  const heading =
    stage === 1
      ? 'Snegithan is thinking…'
      : stage === 2
        ? 'Calendar update identified'
        : 'Opening Boss’s Calendar…'

  return (
    <div
      className="trn-overlay"
      role="status"
      aria-live="polite"
      aria-label="AI is processing your calendar request"
    >
      <div className="trn-card">
        <div className="trn-orb-wrap">
          <span className="trn-orb-ring" aria-hidden="true" />
          <span className="trn-orb-core">
            <SparkleIcon size={22} />
          </span>
        </div>

        <h2 className="trn-stage-title">{heading}</h2>
        <p className="trn-prompt-quote">“{parsedRequest.raw}”</p>

        <div className="trn-steps">
          {STEPS.map((step) => {
            const done = stage > step.id
            const current = stage === step.id
            const text =
              step.id === 3
                ? `${parsedRequest.action === 'remove' ? 'Clearing' : 'Updating'} ${parsedRequest.readableDate} → ${parsedRequest.title}`
                : step.label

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
                <span>{text}</span>
              </div>
            )
          })}
        </div>

        <div className="trn-progress" aria-hidden="true">
          <div className="trn-progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}
