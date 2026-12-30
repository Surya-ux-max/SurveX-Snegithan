/**
 * Self-contained Web Audio API ambient sky soundscape.
 * Generates a calm, airy Lydian pad, gentle high-altitude cloud breeze,
 * occasional crystal bell harmonics, and soft transition chimes —
 * zero external audio files or copyright dependencies.
 */

const CHORD_PROGRESSION = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [174.61, 220.0, 261.63, 329.63, 493.88], // Fmaj7#11 (airy sky lift)
  [220.0, 261.63, 329.63, 392.0, 493.88],  // Amin9
  [196.0, 261.63, 293.66, 392.0, 493.88],  // Gsus4 / G6
]

const CHIME_NOTES = [523.25, 587.33, 659.25, 783.99, 987.77, 1046.5]

class SkyAudioEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.isPlaying = false
    this.chordIndex = 0
    this.padTimer = null
    this.chimeTimer = null
    this.breezeNode = null
    this.activeVoices = new Set()
    this.listeners = new Set()
    this.userMuted = false
  }

  subscribe(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  emit() {
    this.listeners.forEach((fn) => fn(this.isPlaying))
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
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }

    return this.ctx
  }

  createBreeze(ctx) {
    if (this.breezeNode) return
    const bufferSize = ctx.sampleRate * 3
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const channel = buffer.getChannelData(0)

    // Soft pink-ish filtered noise for a calm high-altitude cloud breeze
    let b0 = 0
    let b1 = 0
    let b2 = 0
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1
      b0 = 0.997 * b0 + white * 0.029
      b1 = 0.985 * b1 + white * 0.032
      b2 = 0.95 * b2 + white * 0.048
      channel[i] = (b0 + b1 + b2 + white * 0.02) * 0.32
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    noise.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(340, ctx.currentTime)
    filter.Q.setValueAtTime(0.65, ctx.currentTime)

    // Slow wind modulation LFO
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.setValueAtTime(0.08, ctx.currentTime)
    lfoGain.gain.setValueAtTime(140, ctx.currentTime)
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)

    const breezeGain = ctx.createGain()
    breezeGain.gain.setValueAtTime(0.09, ctx.currentTime)

    noise.connect(filter)
    filter.connect(breezeGain)
    breezeGain.connect(this.masterGain)

    noise.start()
    lfo.start()
    this.breezeNode = { noise, lfo, breezeGain }
  }

  playPadChord() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const freqs = CHORD_PROGRESSION[this.chordIndex % CHORD_PROGRESSION.length]
    this.chordIndex += 1

    const duration = 8.4

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(640, now)
    filter.frequency.linearRampToValueAtTime(1020, now + duration * 0.45)
    filter.frequency.linearRampToValueAtTime(520, now + duration)
    filter.connect(this.masterGain)

    const chordGain = ctx.createGain()
    chordGain.gain.setValueAtTime(0.0001, now)
    chordGain.gain.linearRampToValueAtTime(0.11 / freqs.length, now + 2.4)
    chordGain.gain.setValueAtTime(0.11 / freqs.length, now + duration - 2.8)
    chordGain.gain.linearRampToValueAtTime(0.0001, now + duration)
    chordGain.connect(filter)

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
      // Very slight detune gives a lush warm ensemble chorus
      osc.frequency.setValueAtTime(freq, now)
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, now)
      osc.connect(chordGain)
      osc.start(now)
      osc.stop(now + duration + 0.1)

      this.activeVoices.add(osc)
      osc.onended = () => {
        this.activeVoices.delete(osc)
      }
    })
  }

  playSparkleChime() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const freq = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)]

    const osc = ctx.createOscillator()
    const overtone = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    overtone.type = 'sine'
    overtone.frequency.setValueAtTime(freq * 2, now)

    const overGain = ctx.createGain()
    overGain.gain.setValueAtTime(0.18, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.038, now + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2)

    osc.connect(gain)
    overtone.connect(overGain)
    overGain.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + 3.3)
    overtone.stop(now + 3.3)
  }

  start() {
    const ctx = this.ensureContext()
    if (!ctx || this.isPlaying) return

    this.isPlaying = true
    this.createBreeze(ctx)

    const now = ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
    this.masterGain.gain.linearRampToValueAtTime(0.75, now + 1.4)

    this.playPadChord()
    this.padTimer = window.setInterval(() => this.playPadChord(), 6200)

    this.chimeTimer = window.setInterval(() => {
      if (Math.random() > 0.35) this.playSparkleChime()
    }, 3400)

    this.emit()
  }

  stop() {
    if (!this.isPlaying) return
    this.isPlaying = false

    if (this.padTimer) window.clearInterval(this.padTimer)
    if (this.chimeTimer) window.clearInterval(this.chimeTimer)
    this.padTimer = null
    this.chimeTimer = null

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55)
    }

    this.emit()
  }

  toggle() {
    if (this.isPlaying) {
      this.userMuted = true
      this.stop()
    } else {
      this.userMuted = false
      this.start()
    }
    return this.isPlaying
  }

  /** Called on first user gesture so browser autoplay policies allow gentle startup */
  unlockOnGesture() {
    if (!this.isPlaying && !this.userMuted) {
      this.start()
    }
  }

  /** Soft rising harmonic shimmer when entering the dashboard */
  playEnterChime() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const notes = [523.25, 659.25, 783.99]

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.08
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, t)

      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.055, t + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4)

      osc.connect(gain)
      gain.connect(this.masterGain)
      osc.start(t)
      osc.stop(t + 1.45)
    })
  }

  /** Gentle two-note confirmation chime when Boss's Calendar updates live */
  playUpdateChime() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const notes = [587.33, 880.0]

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.1
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, t)

      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.06, t + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2)

      osc.connect(gain)
      gain.connect(this.masterGain)
      osc.start(t)
      osc.stop(t + 1.25)
    })
  }
}

export const skyAudio = new SkyAudioEngine()
