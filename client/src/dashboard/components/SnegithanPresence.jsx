import { useEffect, useState } from 'react'
import { SnegithanFace } from './SnegithanFace'
import { EMOTION_META } from '../utils/emotionEngine'

/**
 * Minimal pure-black Snegithan face floating cleanly with zero rings, disks,
 * ticks, or extra chrome — ONLY eyebrows, eyes, and mouth.
 */
export function SnegithanPresence({
  mode = 'idle',
  emotion = 'calm',
  reactionReply = '',
  audioLevel = 0,
  caretRatio = 0,
  liveText = '',
  onCycleMood,
}) {
  const [gaze, setGaze] = useState({ x: 0, y: 0 })
  const isActive = mode !== 'idle' || emotion !== 'calm'
  const level = Math.max(0, Math.min(1, audioLevel))
  const meta = EMOTION_META[emotion] || EMOTION_META.calm

  useEffect(() => {
    if (!isActive) return undefined
    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const nx = (event.clientX / window.innerWidth - 0.5) * 2
      const ny = (event.clientY / window.innerHeight - 0.5) * 2
      setGaze({ x: nx * 3.8, y: ny * 2.6 })
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [isActive])

  // While typing, roll eyes downward right at the input field & follow the caret left -> right
  const isReading = mode === 'typing'
  const effectiveGazeX = isReading ? caretRatio * 4.8 : gaze.x
  const effectiveGazeY = isReading ? 4.2 : gaze.y
  const readingTilt = isReading ? caretRatio * 2.4 : 0

  const voiceScale = mode === 'listening' ? (1 + level * 0.14).toFixed(3) : '1'

  const captionText =
    reactionReply ||
    (mode === 'listening'
      ? liveText || 'Listening…'
      : mode === 'thinking'
        ? 'Updating…'
        : '')

  return (
    <div
      className={`prx-stage prx-stage--${mode} prx-emotion--${emotion}${
        isActive ? ' is-active' : ''
      }`}
      aria-live="polite"
      aria-hidden={!isActive}
    >
      <button
        type="button"
        className="prx-face-btn"
        onClick={onCycleMood}
        style={{ transform: `scale(${voiceScale})` }}
        title={`${meta.label} — tap to switch`}
        aria-label={`Snegithan expression: ${meta.label}. Click to change mood.`}
      >
        <SnegithanFace
          emotion={emotion}
          mode={mode}
          audioLevel={level}
          gazeX={effectiveGazeX}
          gazeY={effectiveGazeY}
          readingTilt={readingTilt}
        />
      </button>

      {captionText ? <span className="prx-caption">{captionText}</span> : null}
    </div>
  )
}
