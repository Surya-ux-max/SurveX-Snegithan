import { useEffect, useState } from 'react'
import { SnegithanFace } from './SnegithanFace'
import { EMOTION_META } from '../utils/emotionEngine'

const TICK_COUNT = 12
const RAY_COUNT = 24

const TICKS = Array.from({ length: TICK_COUNT }, (_, i) => i * (360 / TICK_COUNT))
const RAYS = Array.from({ length: RAY_COUNT }, (_, i) => ({
  angle: i * (360 / RAY_COUNT),
  phase: ((i * 7) % RAY_COUNT) / RAY_COUNT,
}))

/**
 * Snegithan's living presence:
 * Combines your soulful hand-drawn expressive face with our daylight frosted
 * Sky-Compass aperture, reacting live to mood/emotion/voice/typing!
 */
export function SnegithanPresence({
  mode = 'idle',
  emotion = 'calm',
  reactionReply = '',
  audioLevel = 0,
  pulseKey = 0,
  liveText = '',
  onCycleMood,
}) {
  const [gaze, setGaze] = useState({ x: 0, y: 0 })
  const isActive = mode !== 'idle' || emotion !== 'calm'
  const level = Math.max(0, Math.min(1, audioLevel))
  const meta = EMOTION_META[emotion] || EMOTION_META.calm

  // Subtle eye tracking toward pointer while Snegithan is awake
  useEffect(() => {
    if (!isActive) return undefined
    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const nx = (event.clientX / window.innerWidth - 0.5) * 2
      const ny = (event.clientY / window.innerHeight - 0.5) * 2
      setGaze({ x: nx * 3.4, y: ny * 2.4 })
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [isActive])

  // Look slightly down at the composer while Boss is typing
  const effectiveGazeX = mode === 'typing' ? Math.sin(pulseKey * 0.55) * 1.4 : gaze.x
  const effectiveGazeY = mode === 'typing' ? 2.1 : gaze.y
  const dialAngle = mode === 'typing' ? (pulseKey * 12) % 360 : 0

  const captionText =
    reactionReply ||
    (mode === 'listening'
      ? liveText || 'Listening…'
      : mode === 'thinking'
        ? 'Updating Boss’s Calendar…'
        : '')

  return (
    <div
      className={`prx-stage prx-stage--${mode} prx-emotion--${emotion}${
        isActive ? ' is-active' : ''
      }`}
      style={{
        '--prx-accent': meta.accent,
        '--prx-tint': meta.tint,
        '--prx-level': level.toFixed(3),
        '--prx-dial': `${dialAngle}deg`,
      }}
      aria-live="polite"
      aria-hidden={!isActive}
    >
      <div className="prx-instrument">
        <span className="prx-aura" aria-hidden="true" />

        {/* 24-ray radial acoustic sundial reacts live to voice */}
        <div className="prx-rays" aria-hidden="true">
          {RAYS.map((ray) => {
            const dynamicScale =
              mode === 'listening' && level > 0.04
                ? (
                    0.35 +
                    level * (0.65 + 0.55 * Math.sin(ray.phase * Math.PI * 2 + pulseKey))
                  ).toFixed(2)
                : undefined

            return (
              <span
                key={ray.angle}
                className="prx-ray-arm"
                style={{ transform: `rotate(${ray.angle}deg)` }}
              >
                <span
                  className="prx-ray-bar"
                  style={
                    dynamicScale
                      ? { transform: `scaleY(${dynamicScale})`, animation: 'none' }
                      : { animationDelay: `${(-ray.phase * 1.4).toFixed(2)}s` }
                  }
                />
              </span>
            )
          })}
        </div>

        {/* Outer frosted astrolabe ring tinted subtly to current mood */}
        <div className="prx-ring-outer" aria-hidden="true">
          <span className="prx-arc prx-arc--a" />
          <span className="prx-arc prx-arc--b" />
        </div>

        {/* 12-tick calendar dial rotates subtly on keystrokes */}
        <div className="prx-dial" aria-hidden="true">
          {TICKS.map((angle, idx) => (
            <span
              key={angle}
              className={`prx-tick${idx % 3 === 0 ? ' is-major' : ''}`}
              style={{ transform: `rotate(${angle}deg)` }}
            />
          ))}
        </div>

        {/* Tactile mechanical shutter ring on keystroke */}
        {mode === 'typing' && pulseKey > 0 ? (
          <span key={pulseKey} className="prx-shutter-echo" aria-hidden="true" />
        ) : null}

        {/* Porcelain living face disk (clickable to cycle moods playfully!) */}
        <button
          type="button"
          className="prx-face-disk"
          onClick={onCycleMood}
          title={`Mood: ${meta.label} — click to switch`}
          aria-label={`Snegithan mood is ${meta.label}. Click to change expression.`}
        >
          <SnegithanFace
            emotion={emotion}
            mode={mode}
            audioLevel={level}
            gazeX={effectiveGazeX}
            gazeY={effectiveGazeY}
          />
        </button>
      </div>

      {/* Minimal mood tag + reply line */}
      <div className="prx-meta-row">
        <span className="prx-mood-chip">
          <span className="prx-mood-dot" aria-hidden="true" />
          <span>{meta.label}</span>
        </span>
        {captionText ? <span className="prx-caption">{captionText}</span> : null}
      </div>
    </div>
  )
}
