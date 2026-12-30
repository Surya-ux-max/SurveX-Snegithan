import { useOutletContext } from 'react-router-dom'
import { BossCalendarView } from '../BossCalendarView'

export function CalendarRoute() {
  const {
    calYear,
    calMonth,
    handleChangeMonth,
    events,
    selectedDateKey,
    setSelectedDateKey,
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
      events={events}
      selectedDateKey={selectedDateKey}
      onSelectDateKey={setSelectedDateKey}
      lastAiUpdate={lastAiUpdate}
      onDismissToast={dismissToast}
      onSubmitCommand={runAiFlow}
      busy={processing}
    />
  )
}
