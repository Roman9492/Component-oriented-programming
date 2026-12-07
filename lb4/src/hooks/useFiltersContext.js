import { useContext } from 'react'
import { FiltersContext } from '../context/FiltersContext'

export function useFiltersContext() {
  const context = useContext(FiltersContext)
  if (context === null) {
    throw new Error('useFiltersContext потрібно викликати всередині FiltersProvider')
  }
  return context
}
