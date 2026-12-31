import { useEffect, useState } from 'react'
import { CalendarIcon, UnderlineSvg } from '../shared/BrandIcons'
import { AIOrb } from './components/AIOrb'
import { CommandComposer } from './components/CommandComposer'
import { useAudioLevel } from './hooks/useAudioLevel'
import { SAMPLE_PROMPTS } from './utils/initialEvents'

export function SchedulerView({ inputValue, onInputChange, onSubmit, busy }) {
  const [interactionMode, setInteractionMode] = useState('idle') // 'idle' | 'typing' | 'listening'
  const [pulseKey, setPulseKey] = useState(0)

  const orbMode = busy ? 'thinking' : interactionMode
  const audioLevel = useAudioLevel(orbMode === 'listening')

  useEffect(() => {
    document.title = 'Scheduler · Snegithan'
  }, [])

  const handleInputChange = (nextValue) => {
    onInputChange(nextValue)
    if (nextValue.trim().length > 0 && orbMode !== 'listening') {
      setPulseKey((prev) => prev + 1)
    }
  }

  return (
    <section
      className={`sch-view${orbMode !== 'idle' ? ' is-interacting' : ''}`}
      aria-labelledby="scheduler-heading"
    >
      {/* Initial calm heading folds upward smoothly when the AI Orb wakes */}
      <div className="sch-heading-wrap">
        <h1 id="scheduler-heading" className="sch-title">
          What&apos;s on the{' '}
          <span className="sch-title-accent">
            schedule
            <UnderlineSvg className="sch-underline-svg" />
          </span>
          ?
        </h1>
      </div>

      {/* Living Siri / Gemini AI Orb emerges during Text or Voice interaction */}
      <AIOrb
        mode={orbMode}
        audioLevel={audioLevel}
        pulseKey={pulseKey}
        liveText={inputValue}
      />

      <CommandComposer
        value={inputValue}
        onChange={handleInputChange}
        onSubmit={onSubmit}
        onInteractionChange={setInteractionMode}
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
            onClick={() => onSubmit(prompt, 'text')}
          >
            <CalendarIcon size={13} />
            <span>{prompt}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
