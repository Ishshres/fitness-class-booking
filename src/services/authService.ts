import type { LoginResult } from '../types/auth'


const DEMO_EMAIL = 'instructor@fitbook.test'
const DEMO_PASSWORD = 'demo1234'
const SIMULATED_DELAY_MS = 600

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms))

export async function login(email: string, password: string): Promise<LoginResult> {
  await wait(SIMULATED_DELAY_MS)

  if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
    throw new Error('Incorrect email or password.')
  }

  return {
    token: `demo-token-${Date.now()}`,
    user: { email: DEMO_EMAIL, name: 'Demo Instructor' },
  }
}