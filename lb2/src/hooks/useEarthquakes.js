import { useEffect, useState } from 'react'
import { fetchEarthquakes } from '../api/usgs'

export function useEarthquakes() {
  const [earthquakes, setEarthquakes] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const items = await fetchEarthquakes(controller.signal)
        setEarthquakes(items)
        setStatus(items.length === 0 ? 'empty' : 'success')
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message)
        setStatus('error')
      }
    }

    load()

    return () => controller.abort()
  }, [attempt])

  const reload = () => {
    setStatus('loading')
    setError(null)
    setAttempt((prev) => prev + 1)
  }

  return { earthquakes, status, error, reload }
}
