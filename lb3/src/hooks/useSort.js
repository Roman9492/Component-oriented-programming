import { useMemo, useState } from 'react'
import { sortRows } from '../utils/sort'

const TEXT_KEYS = ['place', 'region']

// Сортування як derived state: оригінальний масив не змінюється
export function useSort(rows, initialKey, initialDirection = 'desc') {
  const [sortKey, setSortKey] = useState(initialKey)
  const [sortDirection, setSortDirection] = useState(initialDirection)

  const sortedRows = useMemo(
    () => sortRows(rows, sortKey, sortDirection),
    [rows, sortKey, sortDirection]
  )

  const toggleSort = (key) => {
    if (key === sortKey) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDirection(TEXT_KEYS.includes(key) ? 'asc' : 'desc')
    }
  }

  return { sortedRows, sortKey, sortDirection, toggleSort }
}
