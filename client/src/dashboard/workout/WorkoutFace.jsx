import { useEffect, useState } from 'react'

/**
 * Pure matte-black Snegithan Workout Coach face:
 * Same iconic floating eyebrows, eyes, and curved mouth — with a backwards
 * gym cap, subtle sweat drop, and "psss…" exhale cloud puff (no arms/muscles).
 *
 * States: 'ready' | 'working' | 'rest' | 'hyped' | 'tired' | 'done'
 */
const COACH_FACES = {
  ready: {
    leftBrow: 'M 62 47 Q 74 40 87 45',
    rightBrow: 'M 103 44 Q 116 37 128 40',
    mouth: 'M 83 78 Q 96 90 109 78',
    leftEye: { cx: 76, cy: 60, rx: 4.6, ry: 5.5 },
    rightEye: { cx: 114, cy: 59, rx: 4.4, ry: 5.2 },
    tilt: 0,
    capTilt: -5,
    sweat: false,
    puff: false,
  },
  working: {
    leftBrow: 'M 62 44 Q 75 47 88 53',
    rightBrow: 'M 102 53 Q 115 47 128 44',
    mouth: 'M 84 82 Q 95 79 106 82',
    leftEye: { cx: 77, cy: 62, rx: 4.8, ry: 3.9 },
    rightEye: { cx: 113, cy: 62, rx: 4.8, ry: 3.9 },
    tilt: 0,
    capTilt: -2,
    sweat: true,
    puff: false,
  },
  hyped: {
    leftBrow: 'M 61 38 Q 74 29 87 36',
    rightBrow: 'M 103 36 Q 116 29 129 38',
    mouth: 'M 78 75 Q 95 101 112 75',
    leftEye: { cx: 76, cy: 58, rx: 5.6, ry: 6.8 },
    rightEye: { cx: 114, cy: 58, rx: 5.6, ry: 6.8 },
    tilt: -2,
    capTilt: -10,
    sweat: false,
    puff: false,
  },
  rest: {
    leftBrow: 'M 62 46 Q 74 41 86 47',
    rightBrow: 'M 104 47 Q 116 41 128 46',
    mouth: 'M 85 80 Q 95 88 105 80',
    leftEye: { cx: 76, cy: 61, closed: true, smileArc: true },
    rightEye: { cx: 114, cy: 61, closed: true, smileArc: true },
    tilt: 2,
    capTilt: -4,
    sweat: true,
    puff: true,
  },
  tired: {
    leftBrow: 'M 62 48 Q 74 51 86 44',
    rightBrow: 'M 104 44 Q 116 51 128 48',
    mouth: 'M 85 84 Q 95 79 105 84',
    leftEye: { cx: 76, cy: 63, rx: 4.4, ry: 2.8 },
    rightEye: { cx: 114, cy: 63, rx: 4.4, ry: 2.8 },
    tilt: 5,
    capTilt: 3,
    sweat: true,
    puff: true,
  },
  done: {
    leftBrow: 'M 61 40 Q 74 32 87 39',
    rightBrow: 'M 103 39 Q 116 32 129 40',
    mouth: 'M 78 76 Q 95 99 112 76',
    leftEye: { cx: 76, cy: 59, closed: true, smileArc: true },
    rightEye: { cx: 114, cy: 59, closed: true, smileArc: true },
    tilt: -3,
    capTilt: -8,
    sweat: false,
    puff: false,
  },
}

const INK = '#0d0d0d'

function CoachEye({ spec, blinking }) {
  if (spec.closed || blinking) {
    const curveY = spec.smileArc ? spec.cy - 5.2 : spec.cy + 3.2
    return (
      <path
        d={`M ${spec.cx - 6.4} ${spec.cy + 0.5} Q ${spec.cx} ${curveY} ${spec.cx + 6.4} ${spec.cy + 0.5}`}
        fill="none"
        stroke={INK}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    )
  }

  return (
    <g>
      <ellipse cx={spec.cx} cy={spec.cy} rx={spec.rx} ry={spec.ry} fill={INK} />
      <circle
        cx={spec.cx - spec.rx * 0.3}
        cy={spec.cy - spec.ry * 0.32}
        r={Math.max(1.1, spec.rx * 0.28)}
        fill="#ffffff"
        opacity="0.92"
      />
    </g>
  )
}

export function WorkoutFace({ state = 'ready', onClick }) {
  const [blinking, setBlinking] = useState(false)

  useEffect(() => {
    let t1
    let t2
    const loop = () => {
      t1 = window.setTimeout(() => {
        setBlinking(true)
        t2 = window.setTimeout(() => {
          setBlinking(false)
          loop()
        }, 130)
      }, 2800 + Math.random() * 3000)
    }
    loop()
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  const face = COACH_FACES[state] || COACH_FACES.ready

  return (
    <button
      type="button"
      className={`wk-face-btn wk-face-btn--${state}`}
      onClick={onClick}
      title="Tap to change reaction"
      aria-label={`Workout coach mood: ${state}. Click to change reaction.`}
    >
      <svg
        className="wk-face-svg"
        viewBox="40 6 120 108"
        style={{ transform: `rotate(${face.tilt}deg)` }}
        aria-hidden="true"
      >
        {/* Backwards matte-black gym cap */}
        <g
          className="wk-cap"
          style={{
            transformOrigin: '95px 34px',
            transform: `rotate(${face.capTilt}deg)`,
          }}
        >
          <path d="M 60 35 C 62 12 128 12 130 35 Z" fill={INK} />
          <path
            d="M 68 31 Q 95 25 122 31"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M 54 34 Q 95 27 136 34 L 146 35 Q 149 38 143 40 L 126 37 Q 95 32 60 36 Z"
            fill={INK}
          />
          <circle cx="95" cy="17" r="3" fill={INK} />
        </g>

        {/* Expressive eyebrows */}
        <path
          className="wk-morph"
          d={face.leftBrow}
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          className="wk-morph"
          d={face.rightBrow}
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <CoachEye spec={face.leftEye} blinking={blinking && !face.leftEye.closed} />
        <CoachEye spec={face.rightEye} blinking={blinking && !face.rightEye.closed} />

        {/* Mouth */}
        <path
          className="wk-morph"
          d={face.mouth}
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
        />

        {/* Tiny sliding sweat droplet while pushing hard */}
        {face.sweat ? (
          <path
            className="wk-sweat"
            d="M 134 45 C 138 52 138 57 134 57 C 130 57 130 52 134 45 Z"
            fill="#2383e2"
          />
        ) : null}

        {/* Minimalist "psss…" exhale cloud puff during rest / tired */}
        {face.puff ? (
          <g className="wk-puff" transform="translate(120, 82)">
            <circle cx="0" cy="0" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
            <circle cx="6" cy="-1.5" r="4" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
            <circle cx="-5" cy="1" r="3.4" fill="#ffffff" stroke={INK} strokeWidth="1.9" />
            <circle cx="0" cy="0" r="4.1" fill="#ffffff" />
            <circle cx="6" cy="-1.5" r="3.1" fill="#ffffff" />
            <circle cx="-5" cy="1" r="2.6" fill="#ffffff" />
          </g>
        ) : null}
      </svg>
    </button>
  )
}
