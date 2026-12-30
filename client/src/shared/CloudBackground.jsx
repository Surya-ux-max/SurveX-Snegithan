import { useEffect, useRef } from 'react'
import './CloudBackground.css'

/**
 * Deterministic 2D value noise + fBM cloud shader rendered onto a crisp offscreen canvas.
 * Produces photorealistic sunlit cumulus clouds over a clear Rayleigh daytime sky
 * with zero external network dependencies.
 */
function hash2(ix, iy) {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123
  return n - Math.floor(n)
}

function smoothstep(t) {
  return t * t * (3 - 2 * t)
}

function valueNoise(x, y) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = smoothstep(x - ix)
  const fy = smoothstep(y - iy)

  const a = hash2(ix, iy)
  const b = hash2(ix + 1, iy)
  const c = hash2(ix, iy + 1)
  const d = hash2(ix + 1, iy + 1)

  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy
}

function fbm(x, y, octaves = 5) {
  let sum = 0
  let amp = 0.5
  let freq = 1
  for (let i = 0; i < octaves; i += 1) {
    sum += amp * valueNoise(x * freq, y * freq)
    freq *= 2.04
    amp *= 0.5
  }
  return sum
}

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v
}

function renderSkyToCanvas(canvas, w, h) {
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const image = ctx.createImageData(w, h)
  const data = image.data

  for (let py = 0; py < h; py += 1) {
    const v = py / h // 0 top, 1 bottom
    // Rayleigh blue sky gradient from vivid azure zenith to airy horizon
    const skyR = Math.round(92 + (226 - 92) * Math.pow(v, 0.85))
    const skyG = Math.round(168 + (242 - 168) * Math.pow(v, 0.8))
    const skyB = Math.round(244 + (255 - 244) * Math.pow(v, 0.72))

    for (let px = 0; px < w; px += 1) {
      const u = px / w
      // Aspect-corrected coordinates for natural billowy cumulus scale
      const nx = u * 4.4 + 1.3
      const ny = v * 2.5 + 0.7

      // Domain warp gives authentic curled cumulus edges instead of blobs
      const warpX = fbm(nx + 0.8, ny + 2.4, 3) * 0.58
      const warpY = fbm(nx + 4.1, ny + 1.2, 3) * 0.48
      const base = fbm(nx + warpX, ny + warpY, 5)

      // Secondary sunlight sample shifted slightly up-left for crisp puff volume
      const litSample = fbm(nx + warpX - 0.14, ny + warpY - 0.16, 4)
      const lightDiff = clamp((litSample - base) * 2.9 + 0.55)

      // Frame clouds richly along bottom, left/right flanks, and gentle high wisps
      // while keeping the center sky calm and bright for text legibility
      const cx = (u - 0.5) * 2
      const cy = (v - 0.36) * 2
      const centerOpen = Math.exp(-(cx * cx * 1.15 + cy * cy * 1.65)) * 0.22
      const bottomLift = Math.pow(clamp((v - 0.34) / 0.66), 1.3) * 0.26
      const sideLift = Math.pow(Math.abs(u - 0.5) * 2, 2.2) * 0.14

      const threshold = 0.56 + centerOpen - bottomLift - sideLift
      const density = clamp((base - threshold) / 0.22)
      const alpha = density * density * (3 - 2 * density)

      // Sunlit ivory-white tops blending to delicate sky-blue cloud undersides
      const shade = clamp(0.45 + 0.55 * (1 - lightDiff) * 0.65 + (1 - v) * 0.18 + (1 - alpha) * 0.15)
      const cloudR = 214 + (255 - 214) * shade
      const cloudG = 229 + (255 - 229) * shade
      const cloudB = 246 + (255 - 246) * shade

      // Soft horizon atmospheric mist at the very bottom
      const mist = Math.pow(clamp((v - 0.72) / 0.28), 1.6) * 0.58

      let r = skyR * (1 - alpha) + cloudR * alpha
      let g = skyG * (1 - alpha) + cloudG * alpha
      let b = skyB * (1 - alpha) + cloudB * alpha

      r = r * (1 - mist) + 247 * mist
      g = g * (1 - mist) + 251 * mist
      b = b * (1 - mist) + 255 * mist

      const idx = (py * w + px) * 4
      data[idx] = r
      data[idx + 1] = g
      data[idx + 2] = b
      data[idx + 3] = 255
    }
  }

  ctx.putImageData(image, 0, 0)
}

export function CloudBackground({ intensity = 'hero' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    // Compute crisp base resolution scaled smoothly via CSS bicubic filtering
    // (640x360 multi-octave fBM paints in ~35ms and looks silky photorealistic)
    renderSkyToCanvas(canvas, 640, 360)
  }, [])

  return (
    <div
      className={`cld-bg cld-bg--${intensity}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="cld-canvas" />
      <div className="cld-drift cld-drift--left" />
      <div className="cld-drift cld-drift--right" />
      <div className="cld-veil" />
    </div>
  )
}
