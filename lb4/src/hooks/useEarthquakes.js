import { useMemo } from 'react'
import { useDebounce } from './useDebounce'
import { useFetch } from './useFetch'
import { fetchEarthquakes } from '../api/usgs'
import { filterBySearch } from '../utils/search'

const DEBOUNCE_MS = 400

// Композиція хуків: debounce -> useFetch -> клієнтський пошук.
// filters: поточні значення форми, повертає дані, що відповідають вибірці.
export function useEarthquakes(filters) {
  // серіалізуємо, щоб debounce порівнював примітив (рядок), а не новий об'єкт
  const debouncedKey = useDebounce(JSON.stringify(filters), DEBOUNCE_MS)
  const applied = useMemo(() => JSON.parse(debouncedKey), [debouncedKey])

  const { data, loading, error, reload } = useFetch(fetchEarthquakes, {
    minMagnitude: Number(applied.minMagnitude),
    days: Number(applied.days),
    limit: Number(applied.limit),
  })

  const earthquakes = useMemo(
    () => filterBySearch(data ?? [], applied.search),
    [data, applied.search]
  )

  const isEmpty = !loading && !error && earthquakes.length === 0

  return { earthquakes, loading, error, isEmpty, reload, applied }
}
