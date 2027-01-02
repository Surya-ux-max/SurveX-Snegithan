import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { CloudBackground } from '../shared/CloudBackground'
import { SnegithanMark } from '../shared/BrandIcons'
import { SoundToggle } from '../shared/SoundToggle'
import { skyAudio } from '../shared/skyAudio'
import { Sidebar } from './components/Sidebar'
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
import './styles/calendar.css'

export function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [promptInput, setPromptInput] = useState('')
  const [events, setEvents] = useState(INITIAL_CALENDAR_EVENTS)
  const [history, setHistory] = useState(INITIAL_HISTORY)

  const [calYear, setCalYear] = useState(2027)
  const [calMonth, setCalMonth] = useState(0) // January 2027
  const [selectedDateKey, setSelectedDateKey] = useState('2027-01-02')

  const [busy, setBusy] = useState(false)
  const [liveTarget, setLiveTarget] = useState(null) // { parsed, phase: 'targeting' | 'writing' }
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

  const commitCalendarUpdate = (parsed) => {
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

    setLastAiUpdate(parsed)
    skyAudio.playUpdateChime()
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

    // Pure mood / reaction requests stay right on screen & modulate Snegithan's face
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

    clearTimers()
    setBusy(true)
    setPromptInput('')
    setEmotion(detected ? detected.emotion : 'happy')
    setReactionReply(detected ? detected.reply : '')
    setHistory((prev) => [
      { id: parsed.id, prompt: parsed.raw, dateLabel: parsed.readableDate, inputMode },
      ...prev.slice(0, 11),
    ])

    // Switch straight to Boss's Calendar quickly and smoothly (no blocking modal!)
    setCalYear(parsed.year)
    setCalMonth(parsed.monthIndex)
    setSelectedDateKey(parsed.dateKey)
    setLastAiUpdate(null)
    setLiveTarget({ parsed, phase: 'targeting' })

    const alreadyOnCalendar = location.pathname.includes('/calendar')
    if (!alreadyOnCalendar) {
      navigate('/dashboard/calendar')
    }

    // Brief lively beat so user watches the exact target day light up before the event writes itself in
    const writeDelay = alreadyOnCalendar ? 340 : 460
    const t1 = window.setTimeout(() => {
      setLiveTarget({ parsed, phase: 'writing' })
      commitCalendarUpdate(parsed)
    }, writeDelay)

    const t2 = window.setTimeout(() => {
      setLiveTarget(null)
      setBusy(false)
    }, writeDelay + 480)

    timersRef.current = [t1, t2]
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

  const addManualEvent = (dateKey, title) => {
    const [y, m, d] = dateKey.split('-').map(Number)
    const newEvent = {
      id: `manual-${Date.now()}`,
      dateKey,
      year: y,
      monthIndex: m - 1,
      day: d,
      title,
      time: 'All day',
      tone: 'blue',
      source: 'manual',
    }
    setEvents((prev) => [...prev, newEvent])
    createCalendarEvent(newEvent).catch(() => {})
    skyAudio.playUpdateChime()
  }

  const deleteEvent = (eventId) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== eventId))
    deleteCalendarEventById(eventId).catch(() => {})
  }

  const outletContext = {
    promptInput,
    setPromptInput,
    runAiFlow,
    processing: busy,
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
    addManualEvent,
    deleteEvent,
    liveTarget,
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
    </div>
  )
}
