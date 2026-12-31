/**
 * Living Siri / Gemini-inspired AI Orb that materializes smoothly when the user
 * starts interacting via either Text (`typing`) or Voice (`listening`), and
 * reacts in real time to keystrokes and live microphone audio amplitude.
 *
 * Modes: 'idle' | 'typing' | 'listening' | 'thinking'
 */
export function AIOrb({
  mode = 'idle',
  audioLevel = 0,
  pulseKey = 0,
  liveText = '',
}) {
  const isActive = mode !== 'idle'
  const clampedLevel = Math.max(0, Math.min(1, audioLevel))

  // Real-time GPU scale driven smoothly by mic volume during voice chat
  const orbScale =
    mode === 'listening'
      ? (1 + clampedLevel * 0.24).toFixed(3)
      : mode === 'thinking'
        ? '1.08'
        : '1'

  const ringScale =
    mode === 'listening' ? (1.06 + clampedLevel * 0.42).toFixed(3) : '1'

  return (
    <div
      className={`orb-stage orb-stage--${mode}${isActive ? ' is-active' : ''}`}
      aria-live="polite"
      aria-hidden={!isActive}
    >
      <div
        className="orb-cluster"
        style={{
          '--orb-scale': orbScale,
          '--orb-ring-scale': ringScale,
        }}
      >
        {/* Soft expanding acoustic rings (active on voice / thinking) */}
        <span className="orb-halo orb-halo--outer" aria-hidden="true" />
        <span className="orb-halo orb-halo--inner" aria-hidden="true" />

        {/* Keystroke ripple burst on text chat */}
        {mode === 'typing' && pulseKey > 0 ? (
          <span key={pulseKey} className="orb-key-pulse" aria-hidden="true" />
        ) : null}

        {/* Core morphing Siri / Gemini sphere */}
        <div className="orb-sphere" aria-hidden="true">
          <span className="orb-lobe orb-lobe--one" />
          <span className="orb-lobe orb-lobe--two" />
          <span className="orb-lobe orb-lobe--three" />
          <span className="orb-lobe orb-lobe--core" />
          <span className="orb-glass-sheen" />
        </div>

        {/* Fine orbital light ribbons visible in text / thinking modes */}
        <span className="orb-ribbon orb-ribbon--a" aria-hidden="true" />
        <span className="orb-ribbon orb-ribbon--b" aria-hidden="true" />
      </div>

      {/* Live voice wave bars beneath the orb when listening */}
      <div className="orb-wave" aria-hidden="true">
        {[0.55, 0.9, 1.0, 0.85, 0.5].map((weight, idx) => (
          <span
            key={idx}
            className="orb-wave-bar"
            style={
              mode === 'listening' && clampedLevel > 0.04
                ? {
                    transform: `scaleY(${(0.32 + clampedLevel * weight * 1.15).toFixed(2)})`,
                    animation: 'none',
                  }
                : undefined
            }
          />
        ))}
      </div>

      {/* Subtle status / live caption */}
      <div className="orb-caption">
        {mode === 'listening'
          ? liveText || 'Listening…'
          : mode === 'thinking'
            ? 'Thinking…'
            : mode === 'typing'
              ? liveText
                ? 'Ready to update'
                : 'Type a schedule change…'
              : ''}
      </div>
    </div>
  )
}
