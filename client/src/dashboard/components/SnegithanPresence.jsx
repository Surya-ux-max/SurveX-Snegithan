/**
 * Original architectural AI presence for Snegithan:
 * "The Sky-Compass" — a serene frosted-glass kinetic instrument blending
 * a minimalist sundial / watch escapement with a live 24-ray acoustic aperture.
 *
 * Designed specifically for Tracky's daylight cloud palette (porcelain, crisp ink,
 * and cerulean — no purple neon plasma or cloned Siri/Gemini spheres).
 *
 * Modes: 'idle' | 'typing' | 'listening' | 'thinking'
 */

const TICK_COUNT = 12
const RAY_COUNT = 24

const TICKS = Array.from({ length: TICK_COUNT }, (_, i) => i * (360 / TICK_COUNT))
const RAYS = Array.from({ length: RAY_COUNT }, (_, i) => ({
  angle: i * (360 / RAY_COUNT),
  phase: ((i * 7) % RAY_COUNT) / RAY_COUNT,
}))

export function SnegithanPresence({
  mode = 'idle',
  audioLevel = 0,
  pulseKey = 0,
  liveText = '',
}) {
  const isActive = mode !== 'idle'
  const level = Math.max(0, Math.min(1, audioLevel))

  // Rotate the delicate dial subtly with every keystroke during text chat
  const dialAngle = mode === 'typing' ? (pulseKey * 15) % 360 : 0

  return (
    <div
      className={`prx-stage prx-stage--${mode}${isActive ? ' is-active' : ''}`}
      aria-live="polite"
      aria-hidden={!isActive}
    >
      <div
        className="prx-instrument"
        style={{
          '--prx-level': level.toFixed(3),
          '--prx-dial': `${dialAngle}deg`,
        }}
      >
        {/* Subtle porcelain halo shadow anchoring the instrument in the sky */}
        <span className="prx-aura" aria-hidden="true" />

        {/* 24-ray radial acoustic sundial (blooms & reacts to live mic amplitude) */}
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

        {/* Outer frosted-glass astrolabe ring */}
        <div className="prx-ring-outer" aria-hidden="true">
          <span className="prx-arc prx-arc--a" />
          <span className="prx-arc prx-arc--b" />
        </div>

        {/* 12-tick Swiss-inspired calendar dial (ticks crisply on keystrokes) */}
        <div className="prx-dial" aria-hidden="true">
          {TICKS.map((angle, idx) => (
            <span
              key={angle}
              className={`prx-tick${idx % 3 === 0 ? ' is-major' : ''}`}
              style={{ transform: `rotate(${angle}deg)` }}
            />
          ))}
        </div>

        {/* Keystroke mechanical shutter echo */}
        {mode === 'typing' && pulseKey > 0 ? (
          <span key={pulseKey} className="prx-shutter-echo" aria-hidden="true" />
        ) : null}

        {/* Inner floating glass bezel */}
        <div className="prx-bezel" aria-hidden="true">
          {/* Iconic geometric diamond-prism core */}
          <div className="prx-prism">
            <span className="prx-prism-inner" />
          </div>
        </div>
      </div>

      {/* Crisp minimal state line */}
      <div className="prx-caption">
        {mode === 'listening'
          ? liveText || 'Listening…'
          : mode === 'thinking'
            ? 'Updating Boss’s Calendar…'
            : mode === 'typing'
              ? liveText
                ? 'Ready to apply'
                : 'Listening for your note…'
              : ''}
      </div>
    </div>
  )
}
