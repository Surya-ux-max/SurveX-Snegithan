import { useState } from 'react'
import { Landing } from './landing/Landing'
import { Dashboard } from './dashboard/Dashboard'

function App() {
  const [page, setPage] = useState('dashboard')

  if (page === 'landing') {
    return <Landing onEnterDashboard={() => setPage('dashboard')} />
  }

  return <Dashboard onBackHome={() => setPage('landing')} />
}

export default App
