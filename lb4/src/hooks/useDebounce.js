import { useEffect, useState } from 'react'

// Загальний хук: повертає value лише після того, як воно не змінювалось delay мс
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    // cleanup скидає таймер, якщо значення змінилось раніше
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
