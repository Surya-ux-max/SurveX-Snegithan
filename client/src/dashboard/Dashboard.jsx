import { useEffect, useRef, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { CloudBackground } from '../shared/CloudBackground'
import { SnegithanMark } from '../shared/BrandIcons'
import { SoundToggle } from '../shared/SoundToggle'
import { skyAudio } from '../shared/skyAudio'
import { Sidebar } from './components/Sidebar'
import { ProcessingOverlay } from './ProcessingOverlay'
import {
  clearCalendarDate,
  createCalendarEvent,
  deleteCalendarEventById,
  interpretSchedulePrompt,
} from './services/schedulerApi'
import {
  EMOTION_META,
  detectEmotion,
  isPureEmotionMessage,
} from './utils/emotionEngine'
import { INITIAL_CALENDAR_EVENTS, INITIAL_HISTORY } from './utils/initialEvents'
import './styles/dashboard.css'
import './styles/scheduler.css'
import './styles/presence.css'
import './styles/transition.css'
import './styles/calendar.css'

export function Dashboard() {
  const navigate = useNavigate()

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [promptInput, setPromptInput] = useState('')
  const [events, setEvents] = useState(INITIAL_CALENDAR_EVENTS)
  const [history, setHistory] = useState(INITIAL_HISTORY)

  const [calYear, setCalYear] = useState(2027)
  const [calMonth, setCalMonth] = useState(0) // January 2027
  const [selectedDateKey, setSelectedDateKey] = useState('2027-01-02')

  const [processing, setProcessing] = useState(false)
  const [processingStage, setProcessingStage] = useState(0)
  const [pendingRequest, setPendingRequest] = useState(null)
  const [lastAiUpdate, setLastAiUpdate] = useState(null)

  const [emotion, setEmotion] = useState('calm')
  const [reactionReply, setReactionReply] = useState('')

  const timersRef = useRef([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  const applyUpdate = async (parsed) => {
    if (parsed.action === 'remove') {
      setEvents((prev) => prev.filter((ev) => ev.dateKey !== parsed.dateKey))
      clearCalendarDate(parsed.dateKey).catch(() => {})
    } else {
      const newEvent = {
        id: parsed.id,
        dateKey: parsed.dateKey,
        year: parsed.year,
        monthIndex: parsed.monthIndex,
        day: parsed.day,
        title: parsed.title,
        time: parsed.time,
        tone: parsed.tone,
        source: 'ai',
      }
      setEvents((prev) => [...prev, newEvent])
      createCalendarEvent(newEvent).catch(() => {})
    }

    setCalYear(parsed.year)
    setCalMonth(parsed.monthIndex)
    setSelectedDateKey(parsed.dateKey)
    setLastAiUpdate(parsed)
    skyAudio.playUpdateChime()
    navigate('/dashboard/calendar')
  }

  const changeEmotion = (nextEmotion, reply = '') => {
    setEmotion(nextEmotion)
    setReactionReply(reply)
  }

  const runAiFlow = async (rawText, inputMode = 'text') => {
    const detected = detectEmotion(rawText)
    const parsed = await interpretSchedulePrompt({
      text: rawText,
      inputMode,
      defaultYear: 2027,
    })

    // Pure mood / reaction requests stay right on screen & modulate Snegithan's face!
    if (detected && isPureEmotionMessage(rawText, parsed)) {
      setEmotion(detected.emotion)
      setReactionReply(detected.reply)
      setPromptInput('')
      skyAudio.playUpdateChime()
      setHistory((prev) => [
        {
          id: `mood-${Date.now()}`,
          prompt: rawText,
          dateLabel: EMOTION_META[detected.emotion]?.label || detected.label,
          inputMode,
        },
        ...prev.slice(0, 11),
      ])
      return
    }

    if (!parsed) return

    if (detected) {
      setEmotion(detected.emotion)
      setReactionReply(detected.reply)
    } else {
      setEmotion('happy')
      setReactionReply('')
    }

    clearTimers()
    setPendingRequest(parsed)
    setProcessing(true)
    setProcessingStage(1)
    setPromptInput('')
    setHistory((prev) => [
      { id: parsed.id, prompt: parsed.raw, dateLabel: parsed.readableDate, inputMode },
      ...prev.slice(0, 11),
    ])

    const t1 = window.setTimeout(() => {
      setProcessingStage(2)
    }, 650)

    const t2 = window.setTimeout(() => {
      setProcessingStage(3)
    }, 1350)

    const t3 = window.setTimeout(() => {
      setProcessing(false)
      setProcessingStage(0)
      applyUpdate(parsed)
    }, 2050)

    timersRef.current = [t1, t2, t3]
  }

  const handleChangeMonth = (delta) => {
    const next = new Date(calYear, calMonth + delta, 1)
    setCalYear(next.getFullYear())
    setCalMonth(next.getMonth())
  }

  const jumpToMonth = (year, month) => {
    setCalYear(year)
    setCalMonth(month)
  }

  const deleteEvent = (eventId) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== eventId))
    deleteCalendarEventById(eventId).catch(() => {})
  }

  const outletContext = {
    promptInput,
    setPromptInput,
    runAiFlow,
    processing,
    emotion,
    reactionReply,
    changeEmotion,
    calYear,
    calMonth,
    handleChangeMonth,
    jumpToMonth,
    events,
    selectedDateKey,
    setSelectedDateKey,
    deleteEvent,
    lastAiUpdate,
    dismissToast: () => setLastAiUpdate(null),
  }

  return (
    <div className="dash-shell">
      <CloudBackground intensity="dashboard" />

      <Sidebar
        onNewPrompt={() => {
          setPromptInput('')
          setEmotion('calm')
          setReactionReply('')
          navigate('/dashboard/scheduler')
        }}
        history={history}
        onSelectHistory={(item) => {
          setPromptInput(item.prompt)
          navigate('/dashboard/scheduler')
        }}
        eventCount={events.length}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="dash-menu-s-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <SnegithanMark size={34} />
            </button>
          </div>

          <SoundToggle />
        </header>

        <main className="dash-workspace">
          <Outlet context={outletContext} />
        </main>
      </div>

      <ProcessingOverlay
        active={processing}
        stage={processingStage}
        parsedRequest={pendingRequest}
      />
    </div>
  )
}
