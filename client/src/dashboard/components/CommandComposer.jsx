import { useEffect, useMemo, useRef, useState } from 'react'
import { CalendarIcon, MicIcon, SendIcon, SparkleIcon, StopIcon } from '../../shared/BrandIcons'
import { parseCalendarRequest } from '../utils/calendarParser'

function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

export function CommandComposer({
  value,
  onChange,
  onSubmit,
  onInteractionChange,
  onCaretChange,
  placeholder = 'Type or speak a schedule update…',
  disabled = false,
  compact = false,
}) {
  const [listening, setListening] = useState(false)
  const [focused, setFocused] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const recognitionRef = useRef(null)
  const inputRef = useRef(null)

  const reportCaret = (el) => {
    if (!onCaretChange || !el) return
    const text = el.value || ''
    const pos = typeof el.selectionStart === 'number' ? el.selectionStart : text.length
    // Approximate horizontal pixel progress across the visible input width
    // (~8.2px avg glyph width for 15.5px Inter) so eyes track from left -> right naturally
    const visibleChars = Math.max(24, Math.floor((el.clientWidth || 420) / 8.2))
    const progress = Math.min(1, Math.max(0, pos / visibleChars))
    // Map [0..1] -> [-1..1] (-1 = far left, 0 = center, +1 = far right)
    const ratio = text.length === 0 ? 0 : progress * 2 - 1
    onCaretChange(ratio)
  }

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch {
          // Ignore unmount stop errors
        }
      }
    }
  }, [])

  // Report live interaction mode ('idle' | 'typing' | 'listening') to parent stage (drives AIOrb)
  useEffect(() => {
    if (!onInteractionChange) return
    if (listening) {
      onInteractionChange('listening')
    } else if (focused || value.trim().length > 0) {
      onInteractionChange('typing')
    } else {
      onInteractionChange('idle')
    }
  }, [listening, focused, value, onInteractionChange])

  // Live intent preview while typing or speaking
  const liveIntent = useMemo(() => {
    const trimmed = value.trim()
    if (trimmed.length < 6) return null
    const parsed = parseCalendarRequest(trimmed, 2027)
    if (!parsed || !parsed.matchedDate) return null
    return parsed
  }, [value])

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
      onChange('Update January 2 as a review day.')
      setVoiceError('Live mic unavailable in this browser — sample voice prompt loaded.')
      return
    }

    const recognition = new SpeechCtor()
    recognition.lang = 'en-US'
    recognition.interimResults = true
    recognition.continuous = false

    let finalTranscript = ''

    recognition.onstart = () => setListening(true)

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

    recognition.onend = () => setListening(false)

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
    const inputMode = listening ? 'voice' : 'text'
    if (listening) stopListening()
    const clean = value.trim()
    if (!clean || disabled) return
    setVoiceError('')
    onSubmit(clean, inputMode)
  }

  return (
    <div className="cmp-wrap">
      <form
        className={`cmp-form${listening ? ' is-listening' : ''}${focused ? ' is-focused' : ''}`}
        onSubmit={handleFormSubmit}
      >
        {compact && (listening || focused || value.trim().length > 0) ? (
          <span
            className={`cmp-mini-prism${listening ? ' is-listening' : ''}`}
            aria-hidden="true"
          />
        ) : null}

        <input
          ref={inputRef}
          type="text"
          className="cmp-input"
          value={value}
          onChange={(event) => {
            onChange(event.target.value)
            reportCaret(event.target)
          }}
          onFocus={(event) => {
            setFocused(true)
            reportCaret(event.target)
          }}
          onBlur={() => setFocused(false)}
          onClick={(event) => reportCaret(event.target)}
          onKeyUp={(event) => reportCaret(event.target)}
          onSelect={(event) => reportCaret(event.target)}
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

      {liveIntent ? (
        <div className="cmp-intent-pill" role="status" aria-live="polite">
          <SparkleIcon size={13} />
          <strong>
            {liveIntent.action === 'remove' ? 'Clear' : 'Mark'} {liveIntent.readableDate}
          </strong>
          {liveIntent.action !== 'remove' ? (
            <>
              <span>→</span>
              <span className="cmp-intent-tag">{liveIntent.title}</span>
            </>
          ) : null}
          <CalendarIcon size={12} style={{ marginLeft: 'auto', opacity: 0.7 }} />
          <span>Boss&apos;s Calendar</span>
        </div>
      ) : listening && compact ? (
        <div className="cmp-mode-hint">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span className="cmp-listening-wave" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span>Listening…</span>
          </span>
        </div>
      ) : voiceError ? (
        <div className="cmp-mode-hint">
          <span className="cmp-error">{voiceError}</span>
        </div>
      ) : null}
    </div>
  )
}
