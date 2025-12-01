// src/services/medicineService.js
// Placeholder Firestore integration for later

export async function addMedicine(userId, medicineData) {
  // TODO: add to Firestore
  return Promise.resolve({ id: Date.now(), ...medicineData })
}

export async function getMedicines(userId) {
  // Sample hardcoded data for now
  return Promise.resolve([
    { id: 1, name: 'Amlodipine', time: '8:00 AM', taken: false, color: 'pink', shape: 'round' },
    { id: 2, name: 'Metformin', time: '1:00 PM', taken: false, color: 'white', shape: 'oval' },
    { id: 3, name: 'Atorvastatin', time: '9:00 PM', taken: false, color: 'blue', shape: 'caplet' },
  ])
}

export async function updateMedicineStatus(medicineId, taken) {
  // TODO: update Firestore
  return Promise.resolve({ id: medicineId, taken })
}

export async function deleteMedicine(medicineId) {
  return Promise.resolve(true)
}

export async function getMedicineLogs(userId, dateRange) {
  return Promise.resolve([])
}
