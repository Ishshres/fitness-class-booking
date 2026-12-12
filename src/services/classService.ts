import type { FitnessClass, FitnessClassInput } from '../types/fitnessClass'

// The JSON path lives in exactly one place.
const DATA_URL = `${import.meta.env.BASE_URL}data/classes.json`
const SIMULATED_DELAY_MS = 600

// In-memory copy of the "server" data. Changes live here until the page is refreshed.
let classStore: FitnessClass[] | null = null

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms))

async function loadStore(): Promise<FitnessClass[]> {
  if (classStore) return classStore

  let response: Response
  try {
    response = await fetch(DATA_URL)
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  }

  if (!response.ok) {
    throw new Error(`Could not load classes (status ${response.status}).`)
  }

  const data: FitnessClass[] = await response.json()
  classStore = data
  return classStore
}

export async function getClasses(): Promise<FitnessClass[]> {
  await wait(SIMULATED_DELAY_MS)
  const store = await loadStore()
  return [...store]
}

export async function getClassById(id: number): Promise<FitnessClass> {
  await wait(SIMULATED_DELAY_MS)
  const store = await loadStore()
  const found = store.find((item) => item.id === id)
  if (!found) throw new Error('That class could not be found.')
  return found
}

export async function createClass(input: FitnessClassInput): Promise<FitnessClass> {
  await wait(SIMULATED_DELAY_MS)
  const store = await loadStore()
  const nextId = Math.max(0, ...store.map((item) => item.id)) + 1
  const created: FitnessClass = { id: nextId, ...input }
  classStore = [...store, created]
  return created
}

export async function updateClass(id: number, input: FitnessClassInput): Promise<FitnessClass> {
  await wait(SIMULATED_DELAY_MS)
  const store = await loadStore()
  if (!store.some((item) => item.id === id)) {
    throw new Error('That class no longer exists, so it cannot be updated.')
  }
  const updated: FitnessClass = { id, ...input }
  classStore = store.map((item) => (item.id === id ? updated : item))
  return updated
}

export async function deleteClass(id: number): Promise<void> {
  await wait(SIMULATED_DELAY_MS)
  const store = await loadStore()
  if (!store.some((item) => item.id === id)) {
    throw new Error('That class no longer exists, so it cannot be deleted.')
  }
  classStore = store.filter((item) => item.id !== id)
}

// Used by tests to start from a clean state.
export function resetClassStore(): void {
  classStore = null
}