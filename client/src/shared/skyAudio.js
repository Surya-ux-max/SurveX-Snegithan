/**
 * Breezy melodic sky soundtrack synthesized cleanly with the Web Audio API.
 * Features a soft felt-piano / music-box melody in bright F Major, gentle
 * arpeggiated accompaniment, soft feedback echo, and a light coastal breeze.
 * Defaults to ON and gracefully unlocks on the first gesture if browsers block autoplay.
 */

const TEMPO_MS = 640 // Relaxed ~94 BPM eighth-note pulse

// Peaceful, uplifting 32-step melodic loop in F Major (freq in Hz, 0 = rest)
const MELODY = [
  // Phrase 1: Fmaj7 -> "floating up"
  523.25, 0, 440.0, 0, 392.0, 0, 349.23, 0,
  // Phrase 2: C/E -> "opening sky"
  440.0, 0, 523.25, 0, 587.33, 0, 523.25, 0,
  // Phrase 3: Dm7 -> "gentle reflection"
  440.0, 0, 392.0, 0, 349.23, 0, 329.63, 0,
  // Phrase 4: Bbmaj7 -> C -> "warm resolution"
  349.23, 0, 440.0, 0, 392.0, 0, 0, 0,
]

// Soft root + fifth broken-chord accompaniment aligned every 4 steps
const BASS_NOTES = [
  { step: 0, freq: 174.61 },  // F3
  { step: 4, freq: 261.63 },  // C4
  { step: 8, freq: 164.81 },  // E3
  { step: 12, freq: 246.94 }, // B3/C4 color -> soft C4? Use G3 (196) or C4 (261.63)
  { step: 16, freq: 146.83 }, // D3
  { step: 20, freq: 220.0 },  // A3
  { step: 24, freq: 233.08 }, // Bb3
  { step: 28, freq: 196.0 },  // G3 -> C4 lift
]

// Keep every accompaniment note consonant in F Major
BASS_NOTES[3].freq = 261.63 // C4

class SkyAudioEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.delayNode = null
    this.isPlaying = false
    this.desiredOn = true // Default ON
    this.stepIndex = 0
    this.seqTimer = null
    this.breezeNode = null
    this.listeners = new Set()
    this.gestureBound = false
  }

  subscribe(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  emit() {
    const active = this.isActive()
    this.listeners.forEach((fn) => fn(active))
  }

  isActive() {
    return this.isPlaying || this.desiredOn
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null

    if (!this.ctx) {
      this.ctx = new AudioCtx()

      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)
      this.masterGain.connect(this.ctx.destination)

      // Soft warm stereo-style echo delay so melody notes bloom like open sky
      this.delayNode = this.ctx.createDelay(1.0)
      this.delayNode.delayTime.setValueAtTime(0.42, this.ctx.currentTime)

      const delayFilter = this.ctx.createBiquadFilter()
      delayFilter.type = 'lowpass'
      delayFilter.frequency.setValueAtTime(1600, this.ctx.currentTime)

      const feedback = this.ctx.createGain()
      feedback.gain.setValueAtTime(0.32, this.ctx.currentTime)

      const wetGain = this.ctx.createGain()
      wetGain.gain.setValueAtTime(0.26, this.ctx.currentTime)

      this.delayNode.connect(delayFilter)
      delayFilter.connect(feedback)
      feedback.connect(this.delayNode)
      delayFilter.connect(wetGain)
      wetGain.connect(this.masterGain)
    }

    return this.ctx
  }

  createBreeze(ctx) {
    if (this.breezeNode) return
    const length = ctx.sampleRate * 4
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    // Smooth silky pink noise (no harsh hiss)
    let b0 = 0
    let b1 = 0
    let b2 = 0
    let b3 = 0
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1
      b0 = 0.99886 * b0 + white * 0.0555179
      b1 = 0.99332 * b1 + white * 0.0750759
      b2 = 0.969 * b2 + white * 0.153852
      b3 = 0.8665 * b3 + white * 0.3104856
      data[i] = (b0 + b1 + b2 + b3) * 0.09
    }

    const src = ctx.createBufferSource()
    src.buffer = buffer
    src.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(420, ctx.currentTime)
    filter.Q.setValueAtTime(0.5, ctx.currentTime)

    // Very gentle rolling wind swell
    const lfo = ctx.createOscillator()
    const lfoAmt = ctx.createGain()
    lfo.frequency.setValueAtTime(0.07, ctx.currentTime)
    lfoAmt.gain.setValueAtTime(190, ctx.currentTime)
    lfo.connect(lfoAmt)
    lfoAmt.connect(filter.frequency)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.16, ctx.currentTime)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    src.start()
    lfo.start()
    this.breezeNode = { src, lfo, gain }
  }

  /** Soft felt-piano / celesta tone with natural warm decay */
  playFeltNote(freq, volume = 0.11, duration = 2.6, sendToEcho = true) {
    if (!this.ctx || !this.masterGain) return
    const ctx = this.ctx
    const now = ctx.currentTime

    const fundamental = ctx.createOscillator()
    const overtone = ctx.createOscillator()
    const lp = ctx.createBiquadFilter()
    const env = ctx.createGain()
    const overGain = ctx.createGain()

    fundamental.type = 'sine'
    fundamental.frequency.setValueAtTime(freq, now)

    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, now)
    overGain.gain.setValueAtTime(0.16, now)

    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(Math.min(2600, freq * 3.8), now)
    lp.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.3), now + duration)

    env.gain.setValueAtTime(0.0001, now)
    env.gain.linearRampToValueAtTime(volume, now + 0.025)
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    fundamental.connect(lp)
    overtone.connect(overGain)
    overGain.connect(lp)
    lp.connect(env)

    env.connect(this.masterGain)
    if (sendToEcho && this.delayNode) {
      env.connect(this.delayNode)
    }

    fundamental.start(now)
    overtone.start(now)
    fundamental.stop(now + duration + 0.08)
    overtone.stop(now + duration + 0.08)
  }

  tick() {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return

    const step = this.stepIndex % MELODY.length
    this.stepIndex += 1

    const melodyFreq = MELODY[step]
    if (melodyFreq > 0) {
      // Slight gentle dynamic variation keeps the melody sounding human
      const accent = step % 8 === 0 ? 1.0 : 0.78
      this.playFeltNote(melodyFreq, 0.1 * accent, 2.5, true)
    }

    const bass = BASS_NOTES.find((b) => b.step === step)
    if (bass) {
      this.playFeltNote(bass.freq, 0.065, 3.4, false)
    }
  }

  start() {
    this.desiredOn = true
    const ctx = this.ensureContext()
    if (!ctx) return

    if (ctx.state === 'suspended') {
      ctx.resume()
        .then(() => {
          if (this.desiredOn && !this.isPlaying) this.beginPlayback(ctx)
        })
        .catch(() => {})
      this.emit()
      return
    }

    if (!this.isPlaying) {
      this.beginPlayback(ctx)
    }
  }

  beginPlayback(ctx) {
    this.isPlaying = true
    this.createBreeze(ctx)

    const now = ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
    this.masterGain.gain.linearRampToValueAtTime(0.85, now + 0.9)

    this.tick()
    if (this.seqTimer) window.clearInterval(this.seqTimer)
    this.seqTimer = window.setInterval(() => this.tick(), TEMPO_MS)
    this.emit()
  }

  stop() {
    this.desiredOn = false
    this.isPlaying = false

    if (this.seqTimer) {
      window.clearInterval(this.seqTimer)
      this.seqTimer = null
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45)
    }

    this.emit()
  }

  toggle() {
    if (this.isActive()) {
      this.stop()
    } else {
      this.start()
    }
    return this.isActive()
  }

  /** Automatically start music on mount and attach a one-time gesture unlock */
  initAutoStart() {
    if (typeof window === 'undefined') return
    if (this.desiredOn && !this.isPlaying) {
      this.start()
    }
    if (this.gestureBound) return
    this.gestureBound = true

    const unlock = () => {
      if (this.desiredOn && (!this.isPlaying || (this.ctx && this.ctx.state !== 'running'))) {
        this.start()
      }
      if (this.ctx && this.ctx.state === 'running') {
        window.removeEventListener('pointerdown', unlock)
        window.removeEventListener('keydown', unlock)
        window.removeEventListener('touchstart', unlock)
      }
    }

    window.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('touchstart', unlock, { passive: true })
    window.addEventListener('keydown', unlock)
  }

  unlockOnGesture() {
    if (this.desiredOn && (!this.isPlaying || (this.ctx && this.ctx.state !== 'running'))) {
      this.start()
    }
  }

  /** Warm F-major rising chime when entering the dashboard */
  playEnterChime() {
    if (!this.desiredOn) return
    const ctx = this.ensureContext()
    if (!ctx || ctx.state !== 'running') return
    ;[349.23, 440.0, 523.25].forEach((freq, idx) => {
      window.setTimeout(() => this.playFeltNote(freq, 0.08, 1.5, true), idx * 75)
    })
  }

  /** Crisp bright confirmation notes when Boss's Calendar updates live */
  playUpdateChime() {
    if (!this.desiredOn) return
    const ctx = this.ensureContext()
    if (!ctx || ctx.state !== 'running') return
    ;[523.25, 698.46].forEach((freq, idx) => {
      window.setTimeout(() => this.playFeltNote(freq, 0.085, 1.4, true), idx * 105)
    })
  }
}

export const skyAudio = new SkyAudioEngine()
