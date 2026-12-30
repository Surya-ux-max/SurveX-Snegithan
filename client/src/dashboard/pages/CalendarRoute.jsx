import { useOutletContext } from 'react-router-dom'
import { BossCalendarView } from '../BossCalendarView'

export function CalendarRoute() {
  const {
    calYear,
    calMonth,
    handleChangeMonth,
    jumpToMonth,
    events,
    selectedDateKey,
    setSelectedDateKey,
    deleteEvent,
    lastAiUpdate,
    dismissToast,
    runAiFlow,
    processing,
  } = useOutletContext()

  return (
    <BossCalendarView
      year={calYear}
      monthIndex={calMonth}
      onChangeMonth={handleChangeMonth}
      onJumpToMonth={jumpToMonth}
      events={events}
      selectedDateKey={selectedDateKey}
      onSelectDateKey={setSelectedDateKey}
      onDeleteEvent={deleteEvent}
      lastAiUpdate={lastAiUpdate}
      onDismissToast={dismissToast}
      onSubmitCommand={runAiFlow}
      busy={processing}
    />
  )
}
