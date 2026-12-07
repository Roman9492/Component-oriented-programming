import { useEffect, useState } from 'react'

// Загальний хук завантаження даних.
// fetcher(params, signal) -> Promise<data>, params має бути JSON-серіалізованим.
// Повертає { data, loading, error, reload }
export function useFetch(fetcher, params) {
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const [attempt, setAttempt] = useState(0)

  const paramsKey = JSON.stringify(params)
  const requestKey = `${attempt}|${paramsKey}`

  useEffect(() => {
    const controller = new AbortController()

    fetcher(JSON.parse(paramsKey), controller.signal)
      .then((data) => {
        setResult({ key: requestKey, data, error: null })
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setResult({ key: requestKey, data: null, error: err.message })
      })

    // cleanup: скасовуємо застарілий запит при зміні параметрів
    return () => controller.abort()
  }, [fetcher, paramsKey, requestKey])

  // loading виводиться зі стану: результат ще не відповідає поточному запиту
  const loading = result.key !== requestKey
  const error = loading ? null : result.error

  const reload = () => setAttempt((prev) => prev + 1)

  return { data: result.data, loading, error, reload }
}
