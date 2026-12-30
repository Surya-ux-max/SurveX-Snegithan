import { useEffect, useRef, useState } from 'react'
import { CloudBackground } from '../shared/CloudBackground'
import { SnegithanMark } from '../shared/BrandIcons'
import { Sidebar } from './components/Sidebar'
import { SchedulerView } from './SchedulerView'
import { BossCalendarView } from './BossCalendarView'
import { ProcessingOverlay } from './ProcessingOverlay'
import { parseCalendarRequest } from './utils/calendarParser'
import { INITIAL_CALENDAR_EVENTS, INITIAL_HISTORY } from './utils/initialEvents'
import './styles/dashboard.css'
import './styles/scheduler.css'
import './styles/transition.css'
import './styles/calendar.css'

export function Dashboard({ onBackHome }) {
  const [activeView, setActiveView] = useState('scheduler')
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

  const timersRef = useRef([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  const applyUpdate = (parsed) => {
    if (parsed.action === 'remove') {
      setEvents((prev) => prev.filter((ev) => ev.dateKey !== parsed.dateKey))
    } else {
      setEvents((prev) => [
        ...prev,
        {
          id: parsed.id,
          dateKey: parsed.dateKey,
          year: parsed.year,
          monthIndex: parsed.monthIndex,
          day: parsed.day,
          title: parsed.title,
          time: parsed.time,
          tone: parsed.tone,
          source: 'ai',
        },
      ])
    }

    setCalYear(parsed.year)
    setCalMonth(parsed.monthIndex)
    setSelectedDateKey(parsed.dateKey)
    setLastAiUpdate(parsed)
    setActiveView('calendar')
  }

  const runAiFlow = (rawText) => {
    const parsed = parseCalendarRequest(rawText, 2027)
    if (!parsed) return

    clearTimers()
    setPendingRequest(parsed)
    setProcessing(true)
    setProcessingStage(1)
    setPromptInput('')
    setHistory((prev) => [
      { id: parsed.id, prompt: parsed.raw, dateLabel: parsed.readableDate },
      ...prev.slice(0, 11),
    ])

    // Stage 2: Destination identified -> Boss's Calendar
    const t1 = window.setTimeout(() => {
      setProcessingStage(2)
    }, 650)

    // Stage 3: Transition into Boss's Calendar
    const t2 = window.setTimeout(() => {
      setProcessingStage(3)
    }, 1350)

    // Complete transition & dynamically apply live calendar update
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

  return (
    <div className="dash-shell">
      <CloudBackground intensity="dashboard" />

      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        onNewPrompt={() => {
          setActiveView('scheduler')
          setPromptInput('')
        }}
        onBackHome={onBackHome}
        history={history}
        onSelectHistory={(item) => {
          if (item.id === 'hist-1') {
            setActiveView('calendar')
            return
          }
          setActiveView('scheduler')
          setPromptInput(item.prompt)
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
              aria-label="Open Snegithan menu"
            >
              <SnegithanMark size={34} />
            </button>

            <span className="dash-view-pill">
              <span className="dash-live-dot" aria-hidden="true" />
              <span>
                {activeView === 'scheduler' ? 'Snegithan' : "Boss's Calendar"}
              </span>
            </span>
          </div>

          <span className="dash-topbar-status">
            {processing
              ? 'Processing request…'
              : `${events.length} scheduled · Agent live`}
          </span>
        </header>

        <main className="dash-workspace">
          {activeView === 'scheduler' ? (
            <SchedulerView
              inputValue={promptInput}
              onInputChange={setPromptInput}
              onSubmit={runAiFlow}
              busy={processing}
            />
          ) : (
            <BossCalendarView
              year={calYear}
              monthIndex={calMonth}
              onChangeMonth={handleChangeMonth}
              events={events}
              selectedDateKey={selectedDateKey}
              onSelectDateKey={setSelectedDateKey}
              lastAiUpdate={lastAiUpdate}
              onDismissToast={() => setLastAiUpdate(null)}
              onSubmitCommand={runAiFlow}
              busy={processing}
            />
          )}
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
