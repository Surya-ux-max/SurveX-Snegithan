import { useEffect, useState } from 'react'

/**
 * Smooth SVG facial geometry inspired directly by the user's hand-drawn sketch:
 * floating expressive eyebrows, crisp soulful oval eyes with natural blinking
 * and subtle cursor/input gaze tracking, and a warm single-stroke curved mouth.
 *
 * Every emotion uses matching SVG path control-point topology so CSS transitions
 * fluidly morph his brows and mouth between moods!
 */
const FACES = {
  calm: {
    // Matches the uploaded sketch: playful slight asymmetric brow lift + warm curve
    leftBrow: 'M 22 40 Q 34 33 47 39',
    rightBrow: 'M 73 38 Q 85 30 98 33',
    mouth: 'M 46 72 Q 60 85 74 72',
    leftEye: { cx: 38, cy: 52, rx: 4.5, ry: 5.5, closed: false },
    rightEye: { cx: 82, cy: 51, rx: 4.2, ry: 5.2, closed: false },
    tilt: 0,
    blush: 0.16,
    sparkle: false,
  },
  happy: {
    leftBrow: 'M 23 36 Q 35 28 47 34',
    rightBrow: 'M 73 34 Q 85 28 97 36',
    mouth: 'M 40 70 Q 60 92 80 70',
    leftEye: { cx: 38, cy: 52, rx: 6, ry: 1.8, closed: true, smileArc: true },
    rightEye: { cx: 82, cy: 52, rx: 6, ry: 1.8, closed: true, smileArc: true },
    tilt: 0,
    blush: 0.56,
    sparkle: false,
  },
  excited: {
    leftBrow: 'M 22 30 Q 34 21 47 28',
    rightBrow: 'M 73 28 Q 86 21 98 30',
    mouth: 'M 41 68 Q 60 96 79 68',
    leftEye: { cx: 38, cy: 50, rx: 5.8, ry: 7.2, closed: false },
    rightEye: { cx: 82, cy: 50, rx: 5.8, ry: 7.2, closed: false },
    tilt: 0,
    blush: 0.52,
    sparkle: true,
  },
  love: {
    leftBrow: 'M 23 38 Q 35 30 47 36',
    rightBrow: 'M 73 36 Q 85 30 97 38',
    mouth: 'M 44 72 Q 60 88 76 72',
    leftEye: { cx: 38, cy: 52, rx: 5.4, ry: 5.4, heart: true },
    rightEye: { cx: 82, cy: 52, rx: 5.4, ry: 5.4, heart: true },
    tilt: -2,
    blush: 0.72,
    sparkle: true,
  },
  wink: {
    leftBrow: 'M 22 39 Q 35 33 47 38',
    rightBrow: 'M 73 33 Q 85 24 98 30',
    mouth: 'M 46 73 Q 63 86 78 69',
    leftEye: { cx: 38, cy: 52, rx: 6, ry: 1.8, closed: true, smileArc: true },
    rightEye: { cx: 82, cy: 51, rx: 4.6, ry: 5.8, closed: false },
    tilt: -4,
    blush: 0.34,
    sparkle: false,
  },
  curious: {
    leftBrow: 'M 22 41 Q 35 39 48 41',
    rightBrow: 'M 72 32 Q 85 21 98 29',
    mouth: 'M 52 75 Q 60 80 68 75',
    leftEye: { cx: 39, cy: 52, rx: 4.6, ry: 5.6, closed: false },
    rightEye: { cx: 82, cy: 50, rx: 5.4, ry: 6.4, closed: false },
    tilt: -6,
    blush: 0.14,
    sparkle: false,
  },
  thinking: {
    leftBrow: 'M 23 39 Q 35 35 48 39',
    rightBrow: 'M 72 33 Q 85 25 97 31',
    mouth: 'M 49 76 Q 60 73 71 75',
    leftEye: { cx: 41, cy: 48, rx: 4.4, ry: 5.2, closed: false },
    rightEye: { cx: 85, cy: 48, rx: 4.4, ry: 5.2, closed: false },
    tilt: 3,
    blush: 0.08,
    sparkle: false,
  },
  listening: {
    leftBrow: 'M 22 35 Q 35 28 47 34',
    rightBrow: 'M 73 34 Q 85 28 98 35',
    mouth: 'M 49 74 Q 60 81 71 74',
    leftEye: { cx: 38, cy: 51, rx: 5.2, ry: 6.4, closed: false },
    rightEye: { cx: 82, cy: 51, rx: 5.2, ry: 6.4, closed: false },
    tilt: 0,
    blush: 0.22,
    sparkle: false,
  },
  surprised: {
    leftBrow: 'M 22 28 Q 35 17 48 27',
    rightBrow: 'M 72 27 Q 85 17 98 28',
    mouth: 'M 54 76 Q 60 90 66 76',
    leftEye: { cx: 38, cy: 50, rx: 5.8, ry: 7.4, closed: false },
    rightEye: { cx: 82, cy: 50, rx: 5.8, ry: 7.4, closed: false },
    tilt: 0,
    blush: 0.12,
    sparkle: false,
  },
  sad: {
    leftBrow: 'M 22 37 Q 34 39 48 31',
    rightBrow: 'M 72 31 Q 86 39 98 37',
    mouth: 'M 45 81 Q 60 69 75 81',
    leftEye: { cx: 38, cy: 54, rx: 4.4, ry: 4.6, closed: false },
    rightEye: { cx: 82, cy: 54, rx: 4.4, ry: 4.6, closed: false },
    tilt: 0,
    blush: 0,
    sparkle: false,
  },
  angry: {
    leftBrow: 'M 22 32 Q 35 37 49 44',
    rightBrow: 'M 71 44 Q 85 37 98 32',
    mouth: 'M 44 80 Q 60 70 76 80',
    leftEye: { cx: 39, cy: 54, rx: 5.0, ry: 3.4, closed: false },
    rightEye: { cx: 81, cy: 54, rx: 5.0, ry: 3.4, closed: false },
    tilt: 0,
    blush: 0,
    sparkle: false,
  },
  sleepy: {
    leftBrow: 'M 23 44 Q 35 41 47 45',
    rightBrow: 'M 73 45 Q 85 41 97 44',
    mouth: 'M 54 76 Q 60 79 66 76',
    leftEye: { cx: 38, cy: 55, rx: 6, ry: 1.5, closed: true, smileArc: false },
    rightEye: { cx: 82, cy: 55, rx: 6, ry: 1.5, closed: true, smileArc: false },
    tilt: 4,
    blush: 0.16,
    sparkle: false,
  },
  proud: {
    leftBrow: 'M 22 36 Q 35 28 48 34',
    rightBrow: 'M 72 34 Q 85 28 98 36',
    mouth: 'M 45 73 Q 63 86 78 70',
    leftEye: { cx: 38, cy: 52, rx: 4.8, ry: 4.6, closed: false },
    rightEye: { cx: 82, cy: 52, rx: 4.8, ry: 4.6, closed: false },
    tilt: -2,
    blush: 0.24,
    sparkle: true,
  },
  confused: {
    leftBrow: 'M 22 42 Q 35 37 48 42',
    rightBrow: 'M 72 30 Q 85 22 98 32',
    mouth: 'M 45 77 Q 60 71 75 78',
    leftEye: { cx: 38, cy: 53, rx: 4.2, ry: 4.2, closed: false },
    rightEye: { cx: 82, cy: 51, rx: 5.5, ry: 6.2, closed: false },
    tilt: 6,
    blush: 0,
    sparkle: false,
  },
}

function EyeShape({ spec, blinking, gazeX, gazeY, color }) {
  const cx = spec.cx + gazeX
  const cy = spec.cy + gazeY

  if (spec.heart && !blinking) {
    return (
      <path
        className="sng-eye-shape"
        d={`M ${cx} ${cy + 5.2} C ${cx - 6.8} ${cy + 0.5} ${cx - 6.4} ${cy - 6} ${cx} ${cy - 2.4} C ${cx + 6.4} ${cy - 6} ${cx + 6.8} ${cy + 0.5} ${cx} ${cy + 5.2} Z`}
        fill={color}
      />
    )
  }

  if (spec.closed || blinking) {
    const curveY = spec.smileArc ? cy - 4.8 : cy + 3.2
    return (
      <path
        className="sng-eye-stroke"
        d={`M ${cx - 6.2} ${cy + 0.5} Q ${cx} ${curveY} ${cx + 6.2} ${cy + 0.5}`}
        fill="none"
        stroke={color}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    )
  }

  return (
    <g>
      <ellipse
        className="sng-eye-shape"
        cx={cx}
        cy={cy}
        rx={spec.rx}
        ry={spec.ry}
        fill={color}
      />
      {/* Tiny sunlit catchlight gives soulful life to his eyes */}
      <circle
        cx={cx - spec.rx * 0.32}
        cy={cy - spec.ry * 0.34}
        r={Math.max(1.2, spec.rx * 0.28)}
        fill="#ffffff"
        opacity="0.92"
      />
    </g>
  )
}

export function SnegithanFace({
  emotion = 'calm',
  mode = 'idle',
  audioLevel = 0,
  gazeX = 0,
  gazeY = 0,
  accentColor = '#191918',
}) {
  const [blinking, setBlinking] = useState(false)

  // Natural organic blinking loop
  useEffect(() => {
    let timeoutId
    let blinkEndId

    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 3400
      timeoutId = window.setTimeout(() => {
        setBlinking(true)
        blinkEndId = window.setTimeout(() => {
          setBlinking(false)
          scheduleBlink()
        }, 130)
      }, delay)
    }

    scheduleBlink()
    return () => {
      window.clearTimeout(timeoutId)
      window.clearTimeout(blinkEndId)
    }
  }, [])

  const face = FACES[emotion] || FACES.calm
  const inkColor =
    emotion === 'angry'
      ? '#b91c1c'
      : emotion === 'love'
        ? '#be3455'
        : accentColor || '#191918'

  // Live mouth opening reacts gently when listening to Boss speak
  const mouthPath =
    mode === 'listening' && audioLevel > 0.08
      ? `M 47 73 Q 60 ${(78 + audioLevel * 18).toFixed(1)} 73 73`
      : face.mouth

  const clampedGx = Math.max(-3.6, Math.min(3.6, gazeX))
  const clampedGy = Math.max(-2.6, Math.min(2.6, gazeY))

  return (
    <svg
      className={`sng-face sng-face--${emotion}`}
      viewBox="0 0 120 110"
      width="88"
      height="80"
      style={{ transform: `rotate(${face.tilt}deg)` }}
      aria-hidden="true"
    >
      {/* Subtle warm cheek glow on happy/excited/love/wink */}
      <ellipse
        cx="26"
        cy="63"
        rx="8.5"
        ry="5"
        fill="#f9a8d4"
        opacity={face.blush * 0.52}
        className="sng-blush"
      />
      <ellipse
        cx="94"
        cy="63"
        rx="8.5"
        ry="5"
        fill="#f9a8d4"
        opacity={face.blush * 0.52}
        className="sng-blush"
      />

      {/* Expressive floating eyebrows (morph smoothly across moods) */}
      <path
        className="sng-brow"
        d={face.leftBrow}
        fill="none"
        stroke={inkColor}
        strokeWidth="4.2"
        strokeLinecap="round"
        style={{ transform: `translate(${clampedGx * 0.45}px, ${clampedGy * 0.4}px)` }}
      />
      <path
        className="sng-brow"
        d={face.rightBrow}
        fill="none"
        stroke={inkColor}
        strokeWidth="4.2"
        strokeLinecap="round"
        style={{ transform: `translate(${clampedGx * 0.45}px, ${clampedGy * 0.4}px)` }}
      />

      {/* Soulful eyes with natural blinks & subtle gaze tracking */}
      <EyeShape
        spec={face.leftEye}
        blinking={blinking && !face.leftEye.closed}
        gazeX={clampedGx}
        gazeY={clampedGy}
        color={inkColor}
      />
      <EyeShape
        spec={face.rightEye}
        blinking={blinking && !face.rightEye.closed}
        gazeX={clampedGx}
        gazeY={clampedGy}
        color={inkColor}
      />

      {/* Expressive single-stroke curved mouth */}
      <path
        className="sng-mouth"
        d={mouthPath}
        fill="none"
        stroke={inkColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Tiny sparkle twinkles on excited / love / proud */}
      {face.sparkle ? (
        <g className="sng-sparkles" fill={emotion === 'love' ? '#e15b7d' : '#2383e2'}>
          <path d="M 104 20 L 105.6 24.4 L 110 26 L 105.6 27.6 L 104 32 L 102.4 27.6 L 98 26 L 102.4 24.4 Z" />
          <path d="M 14 19 L 15.1 22 L 18 23.1 L 15.1 24.2 L 14 27 L 12.9 24.2 L 10 23.1 L 12.9 22 Z" opacity="0.72" />
        </g>
      ) : null}
    </svg>
  )
}
