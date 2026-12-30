import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Landing } from '../landing/Landing'
import { Dashboard } from '../dashboard/Dashboard'
import { SchedulerRoute } from '../dashboard/pages/SchedulerRoute'
import { CalendarRoute } from '../dashboard/pages/CalendarRoute'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Navigate to="/dashboard/scheduler" replace />} />
          <Route path="scheduler" element={<SchedulerRoute />} />
          <Route path="calendar" element={<CalendarRoute />} />
        </Route>

        {/* Friendly short aliases */}
        <Route path="/scheduler" element={<Navigate to="/dashboard/scheduler" replace />} />
        <Route path="/calendar" element={<Navigate to="/dashboard/calendar" replace />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
