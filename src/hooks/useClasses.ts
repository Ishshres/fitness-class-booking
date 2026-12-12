import { useEffect, useState } from 'react'
import { getClasses } from '../services/classService'
import type { FitnessClass } from '../types/fitnessClass'

export function useClasses() {
  const [classes, setClasses] = useState<FitnessClass[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    getClasses()
      .then((data) => {
        if (!cancelled) setClasses(data)
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const reload = () => {
    setIsLoading(true)
    setError(null)
    setReloadKey((key) => key + 1)
  }

  return { classes, isLoading, error, reload }
}