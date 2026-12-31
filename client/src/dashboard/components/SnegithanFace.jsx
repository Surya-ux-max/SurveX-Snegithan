import { useEffect, useState } from 'react'

/**
 * Pure matte-black expressive face (22 moods) inspired directly by the sketch:
 * ONLY floating eyebrows, soulful eyes, and a single-stroke curved mouth,
 * plus subtle playful "psss psss" cloud puffs on steam/exhale moods.
 */
const FACES = {
  calm: {
    leftBrow: 'M 20 38 Q 34 29 49 36',
    rightBrow: 'M 71 35 Q 85 26 100 29',
    mouth: 'M 44 74 Q 60 89 76 74',
    leftEye: { cx: 38, cy: 52, rx: 5.2, ry: 6.2 },
    rightEye: { cx: 82, cy: 51, rx: 4.9, ry: 5.9 },
    tilt: 0,
  },
  happy: {
    leftBrow: 'M 21 33 Q 35 23 49 31',
    rightBrow: 'M 71 31 Q 85 23 99 33',
    mouth: 'M 38 71 Q 60 97 82 71',
    leftEye: { cx: 38, cy: 52, rx: 7, ry: 2, closed: true, smileArc: true },
    rightEye: { cx: 82, cy: 52, rx: 7, ry: 2, closed: true, smileArc: true },
    tilt: 0,
  },
  laughing: {
    leftBrow: 'M 20 30 Q 34 20 49 29',
    rightBrow: 'M 71 29 Q 86 20 100 30',
    mouth: 'M 36 69 Q 60 102 84 69',
    leftEye: { cx: 38, cy: 52, squeeze: 'right' },
    rightEye: { cx: 82, cy: 52, squeeze: 'left' },
    tilt: -3,
  },
  excited: {
    leftBrow: 'M 20 26 Q 34 15 49 24',
    rightBrow: 'M 71 24 Q 86 15 100 26',
    mouth: 'M 39 69 Q 60 100 81 69',
    leftEye: { cx: 38, cy: 50, rx: 6.4, ry: 8 },
    rightEye: { cx: 82, cy: 50, rx: 6.4, ry: 8 },
    tilt: 0,
  },
  love: {
    leftBrow: 'M 21 35 Q 35 26 49 33',
    rightBrow: 'M 71 33 Q 85 26 99 35',
    mouth: 'M 42 73 Q 60 91 78 73',
    leftEye: { cx: 38, cy: 52, heart: true },
    rightEye: { cx: 82, cy: 52, heart: true },
    tilt: -2.5,
  },
  wink: {
    leftBrow: 'M 20 37 Q 35 29 49 35',
    rightBrow: 'M 71 30 Q 85 20 100 27',
    mouth: 'M 44 74 Q 63 89 79 70',
    leftEye: { cx: 38, cy: 52, closed: true, smileArc: true },
    rightEye: { cx: 82, cy: 51, rx: 5.2, ry: 6.5 },
    tilt: -4.5,
  },
  smug: {
    leftBrow: 'M 20 40 Q 35 37 50 40',
    rightBrow: 'M 70 32 Q 86 24 100 31',
    mouth: 'M 46 76 Q 66 86 81 69',
    leftEye: { cx: 38, cy: 54, rx: 5.4, ry: 3.1 },
    rightEye: { cx: 82, cy: 53, rx: 5.4, ry: 3.6 },
    tilt: -3,
  },
  proud: {
    leftBrow: 'M 20 33 Q 35 24 50 31',
    rightBrow: 'M 70 31 Q 85 24 100 33',
    mouth: 'M 43 74 Q 63 90 80 71',
    leftEye: { cx: 38, cy: 52, rx: 5.4, ry: 5.1 },
    rightEye: { cx: 82, cy: 52, rx: 5.4, ry: 5.1 },
    tilt: -2,
  },
  shy: {
    leftBrow: 'M 22 40 Q 35 39 48 33',
    rightBrow: 'M 72 33 Q 85 39 98 40',
    mouth: 'M 49 76 Q 60 83 71 75',
    leftEye: { cx: 34, cy: 54, rx: 4.5, ry: 5.2 },
    rightEye: { cx: 78, cy: 54, rx: 4.5, ry: 5.2 },
    tilt: 4,
    puff: 'side',
  },
  curious: {
    leftBrow: 'M 20 40 Q 35 38 50 40',
    rightBrow: 'M 70 29 Q 85 17 100 26',
    mouth: 'M 52 77 Q 60 83 68 77',
    leftEye: { cx: 39, cy: 53, rx: 5.1, ry: 6.1 },
    rightEye: { cx: 82, cy: 50, rx: 6, ry: 7.2 },
    tilt: -6,
  },
  thinking: {
    leftBrow: 'M 21 38 Q 35 33 50 38',
    rightBrow: 'M 70 30 Q 85 21 99 28',
    mouth: 'M 47 78 Q 60 73 73 77',
    leftEye: { cx: 42, cy: 48, rx: 4.9, ry: 5.8 },
    rightEye: { cx: 86, cy: 48, rx: 4.9, ry: 5.8 },
    tilt: 3.5,
  },
  listening: {
    leftBrow: 'M 20 32 Q 34 24 49 31',
    rightBrow: 'M 71 31 Q 86 24 100 32',
    mouth: 'M 48 76 Q 60 84 72 76',
    leftEye: { cx: 38, cy: 51, rx: 5.8, ry: 7.1 },
    rightEye: { cx: 82, cy: 51, rx: 5.8, ry: 7.1 },
    tilt: 0,
  },
  surprised: {
    leftBrow: 'M 20 24 Q 35 12 50 23',
    rightBrow: 'M 70 23 Q 85 12 100 24',
    mouth: 'M 53 75 Q 60 95 67 75',
    leftEye: { cx: 38, cy: 50, rx: 6.4, ry: 8.2 },
    rightEye: { cx: 82, cy: 50, rx: 6.4, ry: 8.2 },
    tilt: 0,
  },
  mindblown: {
    leftBrow: 'M 20 20 Q 35 8 50 20',
    rightBrow: 'M 70 20 Q 85 8 100 20',
    mouth: 'M 51 74 Q 60 98 69 74',
    leftEye: { cx: 38, cy: 49, rx: 6.6, ry: 8.4 },
    rightEye: { cx: 82, cy: 49, rx: 6.6, ry: 8.4 },
    tilt: 0,
    puff: 'top',
  },
  relieved: {
    leftBrow: 'M 21 37 Q 35 31 49 38',
    rightBrow: 'M 71 38 Q 85 31 99 37',
    mouth: 'M 46 75 Q 60 86 74 75',
    leftEye: { cx: 38, cy: 53, closed: true, smileArc: true },
    rightEye: { cx: 82, cy: 53, closed: true, smileArc: true },
    tilt: -2,
    puff: 'exhale',
  },
  sigh: {
    leftBrow: 'M 21 38 Q 35 41 49 34',
    rightBrow: 'M 71 34 Q 85 41 99 38',
    mouth: 'M 49 78 Q 60 76 71 78',
    leftEye: { cx: 38, cy: 55, closed: true, smileArc: false },
    rightEye: { cx: 82, cy: 55, closed: true, smileArc: false },
    tilt: 3,
    puff: 'exhale',
  },
  sad: {
    leftBrow: 'M 20 36 Q 34 38 50 28',
    rightBrow: 'M 70 28 Q 86 38 100 36',
    mouth: 'M 43 85 Q 60 70 77 85',
    leftEye: { cx: 38, cy: 55, rx: 5, ry: 5.2 },
    rightEye: { cx: 82, cy: 55, rx: 5, ry: 5.2 },
    tilt: 0,
  },
  annoyed: {
    leftBrow: 'M 20 39 Q 35 39 50 40',
    rightBrow: 'M 70 39 Q 85 37 100 38',
    mouth: 'M 44 80 Q 58 76 75 79',
    leftEye: { cx: 42, cy: 53, rx: 5.4, ry: 3.1 },
    rightEye: { cx: 86, cy: 53, rx: 5.4, ry: 3.1 },
    tilt: 0,
    puff: 'steam',
  },
  angry: {
    leftBrow: 'M 20 28 Q 35 34 51 44',
    rightBrow: 'M 69 44 Q 85 34 100 28',
    mouth: 'M 42 84 Q 60 71 78 84',
    leftEye: { cx: 39, cy: 55, rx: 5.6, ry: 3.7 },
    rightEye: { cx: 81, cy: 55, rx: 5.6, ry: 3.7 },
    tilt: 0,
    puff: 'steam',
  },
  confused: {
    leftBrow: 'M 20 41 Q 35 35 50 41',
    rightBrow: 'M 70 27 Q 85 18 100 29',
    mouth: 'M 43 79 Q 60 71 77 80',
    leftEye: { cx: 38, cy: 54, rx: 4.8, ry: 4.7 },
    rightEye: { cx: 82, cy: 51, rx: 6.2, ry: 7 },
    tilt: 6.5,
  },
  speechless: {
    leftBrow: 'M 21 39 Q 35 39 49 39',
    rightBrow: 'M 71 39 Q 85 39 99 39',
    mouth: 'M 47 78 Q 60 78 73 78',
    leftEye: { cx: 38, cy: 53, rx: 3.6, ry: 3.6 },
    rightEye: { cx: 82, cy: 53, rx: 3.6, ry: 3.6 },
    tilt: 0,
  },
  sleepy: {
    leftBrow: 'M 21 43 Q 35 39 49 44',
    rightBrow: 'M 71 44 Q 85 39 99 43',
    mouth: 'M 53 77 Q 60 81 67 77',
    leftEye: { cx: 38, cy: 56, closed: true, smileArc: false },
    rightEye: { cx: 82, cy: 56, closed: true, smileArc: false },
    tilt: 4,
    puff: 'sleep',
  },
}

const INK = '#0d0d0d'

function EyeShape({ spec, blinking, gazeX, gazeY }) {
  const cx = spec.cx + gazeX
  const cy = spec.cy + gazeY

  if (spec.squeeze) {
    const dir = spec.squeeze === 'right' ? 1 : -1
    return (
      <path
        className="sng-eye-stroke"
        d={`M ${cx - 6 * dir} ${cy - 5.5} L ${cx + 6 * dir} ${cy} L ${cx - 6 * dir} ${cy + 5.5}`}
        fill="none"
        stroke={INK}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  }

  if (spec.heart && !blinking) {
    return (
      <path
        className="sng-eye-shape"
        d={`M ${cx} ${cy + 6.2} C ${cx - 8.2} ${cy + 0.6} ${cx - 7.8} ${cy - 7.2} ${cx} ${cy - 2.9} C ${cx + 7.8} ${cy - 7.2} ${cx + 8.2} ${cy + 0.6} ${cx} ${cy + 6.2} Z`}
        fill={INK}
      />
    )
  }

  if (spec.closed || blinking) {
    const curveY = spec.smileArc ? cy - 6 : cy + 4
    return (
      <path
        className="sng-eye-stroke"
        d={`M ${cx - 7.4} ${cy + 0.6} Q ${cx} ${curveY} ${cx + 7.4} ${cy + 0.6}`}
        fill="none"
        stroke={INK}
        strokeWidth="4.6"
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
        fill={INK}
      />
      <circle
        cx={cx - spec.rx * 0.3}
        cy={cy - spec.ry * 0.32}
        r={Math.max(1.3, spec.rx * 0.27)}
        fill="#ffffff"
        opacity="0.92"
      />
    </g>
  )
}

/**
 * Tiny crisp comic "psss psss" cloud puffs drifting softly out of Snegithan.
 */
function CloudPuffAddon({ type }) {
  if (!type) return null

  const puffShape = (
    <g>
      <circle cx="0" cy="0" r="6" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <circle cx="7" cy="-2" r="4.8" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      <circle cx="-6" cy="1.5" r="4.2" fill="#ffffff" stroke={INK} strokeWidth="2.1" />
      {/* Mask internal overlapping seams for a clean single-silhouette cloud */}
      <circle cx="0" cy="0" r="5" fill="#ffffff" />
      <circle cx="7" cy="-2" r="3.9" fill="#ffffff" />
      <circle cx="-6" cy="1.5" r="3.3" fill="#ffffff" />
    </g>
  )

  if (type === 'steam') {
    return (
      <g className="sng-puffs">
        <g className="sng-puff sng-puff--left" transform="translate(8, 36)">
          {puffShape}
        </g>
        <g className="sng-puff sng-puff--right" transform="translate(112, 36)">
          {puffShape}
        </g>
      </g>
    )
  }

  if (type === 'top') {
    return (
      <g className="sng-puffs">
        <g className="sng-puff sng-puff--top-l" transform="translate(26, 6)">
          {puffShape}
        </g>
        <g className="sng-puff sng-puff--top-r" transform="translate(94, 4)">
          {puffShape}
        </g>
      </g>
    )
  }

  if (type === 'exhale') {
    return (
      <g className="sng-puffs">
        <g className="sng-puff sng-puff--exhale" transform="translate(84, 79) scale(0.95)">
          {puffShape}
        </g>
        <g className="sng-puff sng-puff--exhale-2" transform="translate(98, 76) scale(0.65)">
          {puffShape}
        </g>
      </g>
    )
  }

  if (type === 'sleep') {
    return (
      <g className="sng-puffs">
        <g className="sng-puff sng-puff--sleep" transform="translate(106, 26) scale(0.75)">
          {puffShape}
        </g>
      </g>
    )
  }

  // 'side' (shy)
  return (
    <g className="sng-puffs">
      <g className="sng-puff sng-puff--side" transform="translate(108, 56) scale(0.7)">
        {puffShape}
      </g>
    </g>
  )
}

export function SnegithanFace({
  emotion = 'calm',
  mode = 'idle',
  audioLevel = 0,
  gazeX = 0,
  gazeY = 0,
  readingTilt = 0,
}) {
  const [blinking, setBlinking] = useState(false)

  useEffect(() => {
    let timeoutId
    let blinkEndId

    const scheduleBlink = () => {
      const delay = 2500 + Math.random() * 3200
      timeoutId = window.setTimeout(() => {
        setBlinking(true)
        blinkEndId = window.setTimeout(() => {
          setBlinking(false)
          scheduleBlink()
        }, 135)
      }, delay)
    }

    scheduleBlink()
    return () => {
      window.clearTimeout(timeoutId)
      window.clearTimeout(blinkEndId)
    }
  }, [])

  const face = FACES[emotion] || FACES.calm

  const mouthPath =
    mode === 'listening' && audioLevel > 0.06
      ? `M 45 74 Q 60 ${(81 + audioLevel * 24).toFixed(1)} 75 74`
      : face.mouth

  // Wider downward gaze range so he unmistakably rolls eyes down to read what Boss types
  const clampedGx = Math.max(-5.6, Math.min(5.6, gazeX))
  const clampedGy = Math.max(-3.6, Math.min(5.2, gazeY))
  const browDropY = mode === 'typing' ? 1.8 : clampedGy * 0.4
  const totalTilt = face.tilt + readingTilt

  return (
    <svg
      className={`sng-face sng-face--${emotion}`}
      viewBox="-14 -14 148 134"
      style={{ transform: `rotate(${totalTilt.toFixed(1)}deg)` }}
      aria-hidden="true"
    >
      {/* Subtle playful "psss psss" cloud puff add-on */}
      <CloudPuffAddon key={`${emotion}-${face.puff || 'none'}`} type={face.puff} />

      {/* Floating matte-black eyebrows */}
      <path
        className="sng-brow"
        d={face.leftBrow}
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        style={{ transform: `translate(${(clampedGx * 0.35).toFixed(1)}px, ${browDropY.toFixed(1)}px)` }}
      />
      <path
        className="sng-brow"
        d={face.rightBrow}
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        style={{ transform: `translate(${(clampedGx * 0.35).toFixed(1)}px, ${browDropY.toFixed(1)}px)` }}
      />

      {/* Soulful matte-black eyes */}
      <EyeShape
        spec={face.leftEye}
        blinking={blinking && !face.leftEye.closed && !face.leftEye.squeeze}
        gazeX={clampedGx}
        gazeY={clampedGy}
      />
      <EyeShape
        spec={face.rightEye}
        blinking={blinking && !face.rightEye.closed && !face.rightEye.squeeze}
        gazeX={clampedGx}
        gazeY={clampedGy}
      />

      {/* Minimal single-stroke matte-black mouth */}
      <path
        className="sng-mouth"
        d={mouthPath}
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}
