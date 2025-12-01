import React from 'react'

export function LogsPage({ logs = [] }) {
  return (
    <div className="p-6 space-y-4">
      <h3 className="text-2xl font-bold">Medicine Log History</h3>
      {logs.length ? (
        logs.map((l, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl shadow bg-white flex items-center justify-between"
          >
            <div>
              <div className="font-semibold">{l.medicineName}</div>
              <div className="text-sm text-slate-500">
                {l.date} • {l.time}
              </div>
            </div>
            <div className="text-green-500 font-bold">✓</div>
          </div>
        ))
      ) : (
        <div className="p-6 rounded-2xl bg-slate-50 text-slate-500">
          No medicine logs yet — once medicines are taken, they&apos;ll appear here.
        </div>
      )}
    </div>
  )
}
