import { useEffect, useState } from 'react'

/**
 * Tracks real-time microphone volume (0..1) via Web Audio AnalyserNode while `active`.
 * Gracefully stays at 0 if permissions are denied or unsupported so CSS animations take over.
 */
export function useAudioLevel(active) {
  const [level, setLevel] = useState(0)

  useEffect(() => {
    if (!active || typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      return undefined
    }

    let cancelled = false
    let rafId = null
    let stream = null
    let audioCtx = null

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((mediaStream) => {
        if (cancelled) {
          mediaStream.getTracks().forEach((track) => track.stop())
          return
        }

        stream = mediaStream
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        if (!AudioCtx) return

        audioCtx = new AudioCtx()
        const source = audioCtx.createMediaStreamSource(stream)
        const analyser = audioCtx.createAnalyser()
        analyser.fftSize = 256
        analyser.smoothingTimeConstant = 0.72
        source.connect(analyser)

        const data = new Uint8Array(analyser.frequencyBinCount)

        const sample = () => {
          if (cancelled) return
          analyser.getByteFrequencyData(data)
          let sum = 0
          for (let i = 0; i < data.length; i += 1) {
            sum += data[i]
          }
          const avg = sum / data.length
          const normalized = Math.min(1, Math.max(0, (avg - 8) / 88))
          setLevel(normalized)
          rafId = window.requestAnimationFrame(sample)
        }

        sample()
      })
      .catch(() => {
        // Fallback silently to idle CSS waveform animation
      })

    return () => {
      cancelled = true
      setLevel(0)
      if (rafId) window.cancelAnimationFrame(rafId)
      if (stream) stream.getTracks().forEach((track) => track.stop())
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {})
      }
    }
  }, [active])

  return active ? level : 0
}
