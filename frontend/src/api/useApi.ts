import { useCallback, useEffect, useState } from 'react'
import { api, ApiError, type RequestOptions } from './client'

export interface ApiState<T> { data: T | null; error: ApiError | null; loading: boolean; reload: () => void }

/** GET helper with abort-on-unmount and explicit loading/error state. */
export function useApi<T>(path: string | null, query?: RequestOptions['query']): ApiState<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [loading, setLoading] = useState(path !== null)
  const [tick, setTick] = useState(0)
  const queryKey = JSON.stringify(query ?? {})

  useEffect(() => {
    if (path === null) return
    const ctrl = new AbortController()
    setLoading(true); setError(null)
    api<T>(path, { signal: ctrl.signal, query: JSON.parse(queryKey) as RequestOptions['query'] })
      .then((d) => { setData(d); setLoading(false) })
      .catch((e) => {
        if ((e as Error).name === 'AbortError') return
        setError(e instanceof ApiError ? e : new ApiError(0, 'Unexpected error'))
        setLoading(false)
      })
    return () => ctrl.abort()
  }, [path, queryKey, tick])

  const reload = useCallback(() => setTick((t) => t + 1), [])
  return { data, error, loading, reload }
}
