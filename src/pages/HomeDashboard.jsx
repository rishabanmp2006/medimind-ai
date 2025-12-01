import React, { useEffect, useState } from 'react'
import { MedicineCard } from '../components/MedicineCard'
import { CameraVerification } from '../components/CameraVerification'
import useSpeech from '../hooks/useSpeech'
import { getMedicines } from '../services/medicineService'

export function HomeDashboard({ onOpenFamily, onLogsChange, logs, medicines, setMedicines }) {
  const [activeMed, setActiveMed] = useState(null)
  const [showCamera, setShowCamera] = useState(false)
  const speech = useSpeech()

  useEffect(() => {
    if (!medicines || medicines.length === 0) {
      getMedicines('demo-user').then(setMedicines)
    }
  }, [])

  const medicinesTaken = medicines.filter((m) => m.taken).length
  const pending = medicines.length - medicinesTaken

  const handleVerifyClick = (med) => {
    setActiveMed(med)
    setShowCamera(true)
  }

  const handleRemind = (med) => {
    const text = `Time to take your ${med.name}. It's the ${med.color} ${med.shape} pill.`
    speech.speak(text)
  }

  const handleVerified = ({ medicine }) => {
    const updated = medicines.map((m) => (m.id === medicine.id ? { ...m, taken: true } : m))
    setMedicines(updated)
    const newLog = {
      medicineName: medicine.name,
      time: new Date().toLocaleTimeString(),
      date: new Date().toLocaleDateString(),
    }
    onLogsChange([newLog, ...logs])
    speech.speak(`Thanks! ${medicine.name} marked as taken. Great job!`)
    setShowCamera(false)
  }

  const handleCancelCamera = () => setShowCamera(false)

  return (
    <div className="p-6 space-y-6">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">MediMind AI</h1>
          <p className="mt-1 text-lg text-slate-600">
            Your smart medicine companion for worry-free days.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onOpenFamily}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold"
          >
            Family Dashboard
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {medicines.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {medicines.map((m) => (
                <MedicineCard
                  key={m.id}
                  med={m}
                  onVerify={handleVerifyClick}
                  onRemind={handleRemind}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 bg-white rounded-2xl shadow text-center">
              <p className="text-lg">No medicines scheduled for today.</p>
              <p className="text-sm text-slate-500">Add medicines to get started.</p>
            </div>
          )}
        </div>

        <aside className="p-6 rounded-2xl bg-gradient-to-br from-white to-slate-50 shadow space-y-6">
          <div>
            <h3 className="text-xl font-semibold">Today</h3>
            <div className="mt-4 space-y-3 text-lg">
              <div className="flex items-center justify-between">
                <span>Medicines taken</span>
                <strong>{medicinesTaken}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Pending</span>
                <strong>{pending}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Total</span>
                <strong>{medicines.length}</strong>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Recent activity</h4>
            <div className="mt-3 space-y-2">
              {logs.slice(0, 3).map((l, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white/60 p-3 rounded-lg"
                >
                  <div>
                    <div className="font-medium">{l.medicineName}</div>
                    <div className="text-sm text-slate-600">
                      {l.date} {l.time}
                    </div>
                  </div>
                  <div className="text-green-600 font-bold">✓</div>
                </div>
              ))}
              {logs.length === 0 && (
                <div className="text-sm text-slate-500">
                  No logs yet — take your first medicine!
                </div>
              )}
            </div>
          </div>
        </aside>
      </section>

      {showCamera && activeMed && (
        <CameraVerification
          medicine={activeMed}
          onCancel={handleCancelCamera}
          onVerified={(payload) => handleVerified({ medicine: activeMed, ...payload })}
        />
      )}
    </div>
  )
}
