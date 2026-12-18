import { create } from 'zustand'
import type { User } from '../types/auth'

const STORAGE_KEY = 'fitbook-auth'

interface Session {
  token: string | null
  user: User | null
}

interface AuthState extends Session {
  signIn: (token: string, user: User) => void
  signOut: () => void
}

// Restore a saved session after a page refresh.
function loadSession(): Session {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved) as Session
  } catch {
    // Storage unavailable or data corrupted: start logged out.
  }
  return { token: null, user: null }
}

export const useAuthStore = create<AuthState>((set) => ({
  ...loadSession(),

  signIn: (token, user) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }))
    } catch {
      // Ignore: the user is still signed in for this page load.
    }
    set({ token, user })
  },

  signOut: () => {
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore: the in-memory state is still cleared below.
    }
    set({ token: null, user: null })
  },
}))