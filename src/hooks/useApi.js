import { useCallback, useEffect, useState } from 'react'

/**
 * Loads data from the API when a component appears on screen.
 *
 *   const { data, loading, error, reload } = useApi(getInsights)
 *
 * `fetcher` must be a function defined outside the component
 * (for example one from src/api/) so it does not change on every render.
 */
export function useApi(fetcher) {
  const [requestId, setRequestId] = useState(0)
  const [result, setResult] = useState({ requestId: -1, data: null, error: null })

  useEffect(() => {
    let ignore = false // becomes true if the component closes before the data arrives
    const controller = new AbortController()

    fetcher({ signal: controller.signal })
      .then((data) => {
        if (!ignore) setResult({ requestId, data, error: null })
      })
      .catch((error) => {
        if (!ignore) setResult({ requestId, data: null, error })
      })

    return () => {
      ignore = true
      controller.abort()
    }
  }, [fetcher, requestId])

  // Calling reload() starts a new request (used by "Retry" buttons).
  const reload = useCallback(() => setRequestId((id) => id + 1), [])

  return {
    data: result.data,
    error: result.error,
    loading: result.requestId !== requestId,
    reload,
  }
}
