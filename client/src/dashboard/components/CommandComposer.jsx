import { useEffect, useRef, useState } from 'react'
import { MicIcon, SendIcon, StopIcon } from '../../shared/BrandIcons'

function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

export function CommandComposer({
  value,
  onChange,
  onSubmit,
  placeholder = 'Ask Snegithan — e.g. "Update January 2 as a review day."',
  disabled = false,
  compact = false,
}) {
  const [listening, setListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const recognitionRef = useRef(null)

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch {
          // Ignore stop errors during unmount
        }
      }
    }
  }, [])

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // Already stopped
      }
    }
    setListening(false)
  }

  const handleToggleVoice = () => {
    if (disabled) return
    setVoiceError('')

    if (listening) {
      stopListening()
      return
    }

    const SpeechCtor = getSpeechRecognitionCtor()
    if (!SpeechCtor) {
      // Friendly fallback so users on browsers without SpeechRecognition can still demo voice input
      const demo = 'Update January 2 as a review day.'
      onChange(demo)
      setVoiceError('Live mic unavailable in this browser — sample voice prompt loaded.')
      return
    }

    const recognition = new SpeechCtor()
    recognition.lang = 'en-US'
    recognition.interimResults = true
    recognition.continuous = false

    let finalTranscript = ''

    recognition.onstart = () => {
      setListening(true)
    }

    recognition.onresult = (event) => {
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const piece = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          finalTranscript += piece
        } else {
          interim += piece
        }
      }
      onChange((finalTranscript + interim).trim())
    }

    recognition.onerror = (event) => {
      setListening(false)
      if (event.error === 'not-allowed') {
        setVoiceError('Microphone access was denied. Please allow mic permission or type.')
      } else if (event.error !== 'aborted') {
        setVoiceError('Could not capture voice. Try again or type your request.')
      }
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognitionRef.current = recognition
    try {
      recognition.start()
    } catch {
      setListening(false)
      setVoiceError('Could not start microphone.')
    }
  }

  const handleFormSubmit = (event) => {
    event.preventDefault()
    if (listening) stopListening()
    const clean = value.trim()
    if (!clean || disabled) return
    setVoiceError('')
    onSubmit(clean)
  }

  return (
    <div className="cmp-wrap">
      <form
        className={`cmp-form${listening ? ' is-listening' : ''}`}
        onSubmit={handleFormSubmit}
      >
        <input
          type="text"
          className="cmp-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={listening ? 'Listening to your voice…' : placeholder}
          disabled={disabled}
          aria-label="Schedule instruction"
        />

        <div className="cmp-actions">
          <button
            type="button"
            className={`cmp-voice-btn${listening ? ' is-listening' : ''}`}
            onClick={handleToggleVoice}
            disabled={disabled}
            aria-pressed={listening}
            aria-label={listening ? 'Stop voice input' : 'Start voice input'}
            title={listening ? 'Stop listening' : 'Voice input'}
          >
            {listening ? <StopIcon size={15} /> : <MicIcon size={17} />}
            {!compact ? (
              <span className="cmp-voice-label">
                {listening ? 'Stop' : 'Voice'}
              </span>
            ) : null}
          </button>

          <button
            type="submit"
            className="cmp-send-btn"
            disabled={disabled || !value.trim()}
            aria-label="Send instruction"
            title="Send"
          >
            <SendIcon size={17} />
          </button>
        </div>
      </form>

      {!compact || listening || voiceError ? (
        <div className="cmp-mode-hint">
          {listening ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span className="cmp-listening-wave" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <span>Listening… speak clearly, then hit send.</span>
            </span>
          ) : voiceError ? (
            <span className="cmp-error">{voiceError}</span>
          ) : (
            <span>Use text or voice input — AI routes straight to Boss&apos;s Calendar.</span>
          )}
        </div>
      ) : null}
    </div>
  )
}
