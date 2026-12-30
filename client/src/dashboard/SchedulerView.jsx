import { SparkleIcon, UnderlineSvg } from '../shared/BrandIcons'
import { CommandComposer } from './components/CommandComposer'
import { SAMPLE_PROMPTS } from './utils/initialEvents'

export function SchedulerView({ inputValue, onInputChange, onSubmit, busy }) {
  return (
    <section className="sch-view" aria-labelledby="snegithan-heading">
      <div className="sch-hero">
        <div className="sch-eyebrow">
          <SparkleIcon size={14} />
          <span>AI Scheduler · Ready for Boss</span>
        </div>

        <h1 id="snegithan-heading" className="sch-title">
          <span className="sch-title-accent">
            Snegithan
            <UnderlineSvg className="sch-underline-svg" />
          </span>
        </h1>

        <p className="sch-subtitle">
          Speak or type a scheduling instruction — Snegithan understands it, transitions
          live, and updates Boss&apos;s Calendar automatically.
        </p>
      </div>

      {/* Echoing the sketch's subtle AI response preview card */}
      <div className="sch-hint-lines" aria-hidden="true">
        <div className="sch-hint-row">
          <SparkleIcon size={13} />
          <span className="sch-hint-bar sch-hint-bar--lg" />
        </div>
        <div className="sch-hint-row">
          <span style={{ width: 13 }} />
          <span className="sch-hint-bar sch-hint-bar--md" />
        </div>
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
            {prompt}
          </button>
        ))}
      </div>
    </section>
  )
}
