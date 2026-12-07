import { FiltersContext } from './FiltersContext'
import { useFilters } from '../hooks/useFilters'

function FiltersProvider({ children }) {
  const filters = useFilters()

  return (
    <FiltersContext.Provider value={filters}>{children}</FiltersContext.Provider>
  )
}

export default FiltersProvider
