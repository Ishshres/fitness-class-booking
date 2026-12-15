import { useEffect, useState } from 'react'
import { getClassById } from '../services/classService'
import type { FitnessClass } from '../types/fitnessClass'

interface ClassState {
  id: number
  data: FitnessClass | null
  error: string | null
}

export function useClass(id: number) {
  const [state, setState] = useState<ClassState | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    getClassById(id)
      .then((data) => {
        if (!cancelled) setState({ id, data, error: null })
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Something went wrong.'
          setState({ id, data: null, error: message })
        }
      })

    return () => {
      cancelled = true
    }
  }, [id, reloadKey])

  const reload = () => {
    setState(null)
    setReloadKey((key) => key + 1)
  }

  // Still loading if nothing has arrived yet, or what we have is for a different id.
  const isLoading = state === null || state.id !== id

  return {
    fitnessClass: isLoading ? null : state.data,
    error: isLoading ? null : state.error,
    isLoading,
    reload,
  }
}