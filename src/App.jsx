import React, { useState } from 'react'
import { HomeDashboard } from './pages/HomeDashboard'
import { FamilyDashboard } from './pages/FamilyDashboard'
import { LogsPage } from './pages/LogsPage'

export default function App() {
  const [route, setRoute] = useState('home')
  const [patientData] = useState({ name: 'John Doe' })
  const [medicines, setMedicines] = useState([
    { id: 1, name: 'Amlodipine', time: '8:00 AM', taken: false, color: 'pink', shape: 'round' },
    { id: 2, name: 'Metformin', time: '1:00 PM', taken: false, color: 'white', shape: 'oval' },
    { id: 3, name: 'Atorvastatin', time: '9:00 PM', taken: false, color: 'blue', shape: 'caplet' },
  ])
  const [logs, setLogs] = useState([])

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 text-slate-900">
      <div className="max-w-6xl mx-auto">
        <nav className="flex items-center justify-between px-6 pt-6 pb-2">
          <div className="font-bold text-xl">MediMind AI</div>
          <div className="flex gap-2 text-sm">
            <button
              onClick={() => setRoute('home')}
              className={`px-4 py-2 rounded-xl ${
                route === 'home' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setRoute('logs')}
              className={`px-4 py-2 rounded-xl ${
                route === 'logs' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800'
              }`}
            >
              History
            </button>
            <button
              onClick={() => setRoute('family')}
              className={`px-4 py-2 rounded-xl ${
                route === 'family' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800'
              }`}
            >
              Family
            </button>
          </div>
        </nav>

        {route === 'home' && (
          <HomeDashboard
            onOpenFamily={() => setRoute('family')}
            onLogsChange={setLogs}
            logs={logs}
            medicines={medicines}
            setMedicines={setMedicines}
          />
        )}
        {route === 'family' && (
          <FamilyDashboard
            patientName={patientData.name}
            medicines={medicines}
            logs={logs}
            onBack={() => setRoute('home')}
          />
        )}
        {route === 'logs' && <LogsPage logs={logs} />}
      </div>
    </div>
  )
}
