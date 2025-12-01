// src/services/authService.js
// Wrap Firebase auth when you are ready to integrate

export async function signUp(email, password, displayName) {
  return Promise.reject(new Error('signUp not implemented - configure Firebase'))
}

export async function signIn(email, password) {
  return Promise.reject(new Error('signIn not implemented - configure Firebase'))
}

export async function signOut() {
  return Promise.reject(new Error('signOut not implemented - configure Firebase'))
}

export function getCurrentUser() {
  return null
}

export async function updateProfile(userData) {
  return Promise.reject(new Error('updateProfile not implemented - configure Firebase'))
}
