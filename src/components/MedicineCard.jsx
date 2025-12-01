import React from 'react'
import { Check, Clock, Bell } from 'lucide-react'

export function MedicineCard({ med, onVerify, onRemind }) {
  const colorMap = {
    pink: 'from-pink-400 to-pink-600',
    white: 'from-slate-200 to-slate-400',
    blue: 'from-blue-400 to-blue-600',
    green: 'from-emerald-400 to-emerald-600',
  }
  const takenClass = med.taken ? 'opacity-60 ring-2 ring-green-300' : ''

  return (
    <div
      className={`rounded-2xl shadow-md p-5 bg-gradient-to-br ${
        colorMap[med.color] || 'from-indigo-500 to-indigo-700'
      } text-white ${takenClass}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-2xl font-bold">{med.name}</h4>
          <p className="mt-1 text-lg flex items-center gap-2">
            <Clock className="w-4 h-4" /> {med.time}
          </p>
          <p className="mt-2 text-sm">
            Pill:{' '}
            <span className="font-semibold capitalize">
              {med.color} {med.shape}
            </span>
          </p>
        </div>
        <div className="text-right">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20">
            {med.taken ? <Check className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
            <span className="text-sm">{med.taken ? 'Taken' : 'Pending'}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={() => onVerify(med)}
          className="flex-1 px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:opacity-90 active:scale-95"
        >
          Verify &amp; Take
        </button>
        <button
          onClick={() => onRemind(med)}
          className="px-6 py-3 rounded-xl bg-white/20 text-white hover:opacity-90 active:scale-95 flex items-center gap-2"
        >
          <Bell className="w-5 h-5" /> Remind Me
        </button>
      </div>
    </div>
  )
}
