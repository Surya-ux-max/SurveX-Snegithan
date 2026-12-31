import { useEffect, useMemo, useState } from 'react'
import { CalendarIcon, UnderlineSvg } from '../shared/BrandIcons'
import { SnegithanPresence } from './components/SnegithanPresence'
import { CommandComposer } from './components/CommandComposer'
import { useAudioLevel } from './hooks/useAudioLevel'
import { MOOD_CYCLE, detectEmotion } from './utils/emotionEngine'
import { SAMPLE_PROMPTS } from './utils/initialEvents'

export function SchedulerView({
  inputValue,
  onInputChange,
  onSubmit,
  busy,
  emotion,
  reactionReply,
  onChangeEmotion,
}) {
  const [interactionMode, setInteractionMode] = useState('idle') // 'idle' | 'typing' | 'listening'
  const [pulseKey, setPulseKey] = useState(0)

  const presenceMode = busy ? 'thinking' : interactionMode
  const audioLevel = useAudioLevel(presenceMode === 'listening')

  // Live facial modulation previews emotion right as Boss types or speaks!
  const liveDetected = useMemo(() => detectEmotion(inputValue), [inputValue])

  const activeEmotion = busy
    ? 'thinking'
    : liveDetected
      ? liveDetected.emotion
      : presenceMode === 'listening'
        ? 'listening'
        : emotion

  const activeReply = liveDetected
    ? liveDetected.reply
    : reactionReply

  useEffect(() => {
    document.title = 'Scheduler · Snegithan'
  }, [])

  const handleInputChange = (nextValue) => {
    onInputChange(nextValue)
    if (nextValue.trim().length > 0 && presenceMode !== 'listening') {
      setPulseKey((prev) => prev + 1)
    }
  }

  const handleCycleMood = () => {
    const idx = MOOD_CYCLE.indexOf(emotion)
    const next = MOOD_CYCLE[(idx + 1) % MOOD_CYCLE.length]
    onChangeEmotion(next)
  }

  return (
    <section
      className={`sch-view${presenceMode !== 'idle' || emotion !== 'calm' ? ' is-interacting' : ''}`}
      aria-labelledby="scheduler-heading"
    >
      {/* Initial calm heading folds upward smoothly when Snegithan wakes */}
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

      {/* Expressive living face inside our porcelain Sky-Compass */}
      <SnegithanPresence
        mode={presenceMode}
        emotion={activeEmotion}
        reactionReply={activeReply}
        audioLevel={audioLevel}
        pulseKey={pulseKey}
        liveText={inputValue}
        onCycleMood={handleCycleMood}
      />

      <CommandComposer
        value={inputValue}
        onChange={handleInputChange}
        onSubmit={onSubmit}
        onInteractionChange={setInteractionMode}
        placeholder='Try "Update January 2 as a review day" or "wink"'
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
