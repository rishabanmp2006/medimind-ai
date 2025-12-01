import React from 'react'

export function FamilyDashboard({ patientName = 'John Doe', medicines = [], logs = [], onBack }) {
  const total = medicines.length
  const taken = medicines.filter((m) => m.taken).length
  const adherence = total ? Math.round((taken / total) * 100) : 0
  const recent = logs.slice(0, 3)
  const pending = medicines.filter((m) => !m.taken)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">{patientName}</h2>
          <p className="text-slate-600">Family overview</p>
        </div>
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 active:scale-95 text-slate-800"
        >
          Back to Home
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white shadow">
          <h4 className="font-semibold">Adherence</h4>
          <div className="mt-4 text-4xl font-bold">{adherence}%</div>
          <p className="mt-2 text-sm text-slate-500">
            {taken} of {total} medicines taken today
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white shadow md:col-span-2 space-y-6">
          <div>
            <h4 className="font-semibold">Recent activity</h4>
            <div className="mt-4 space-y-2">
              {recent.length ? (
                recent.map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50"
                  >
                    <div>
                      <div className="font-medium">{r.medicineName}</div>
                      <div className="text-sm text-slate-500">
                        {r.date} {r.time}
                      </div>
                    </div>
                    <div className="text-green-500 font-bold">✓</div>
                  </div>
                ))
              ) : (
                <div className="text-sm text-slate-500">No recent activity</div>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Alerts</h4>
            <div className="mt-3 space-y-2">
              {pending.length ? (
                pending.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 rounded-lg bg-orange-50 text-orange-700"
                  >
                    {p.name} — {p.time}
                  </div>
                ))
              ) : (
                <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700">
                  All medicines completed — great job! 🎉
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
