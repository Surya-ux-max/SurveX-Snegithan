import { useEffect } from 'react'
import { CalendarIcon, UnderlineSvg } from '../shared/BrandIcons'
import { CommandComposer } from './components/CommandComposer'
import { SAMPLE_PROMPTS } from './utils/initialEvents'

export function SchedulerView({ inputValue, onInputChange, onSubmit, busy }) {
  useEffect(() => {
    document.title = 'Scheduler · Snegithan'
  }, [])

  return (
    <section className="sch-view" aria-labelledby="scheduler-heading">
      <h1 id="scheduler-heading" className="sch-title">
        What&apos;s on the{' '}
        <span className="sch-title-accent">
          schedule
          <UnderlineSvg className="sch-underline-svg" />
        </span>
        ?
      </h1>

      <CommandComposer
        value={inputValue}
        onChange={onInputChange}
        onSubmit={onSubmit}
        placeholder='Try "Update January 2 as a review day."'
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
    </section>
  )
}
