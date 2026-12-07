import { useDashboardStore } from '../store/useDashboardStore'
import {
  selectFilters,
  selectSetFilter,
  selectResetFilters,
} from '../store/selectors'
import {
  magnitudeOptions,
  periodOptions,
  limitOptions,
} from '../data/filterOptions'

function SelectField({ name, label, options, value, onChange }) {
  return (
    <label className="filter-field">
      <span className="filter-label">{label}</span>
      <select value={value} onChange={(e) => onChange(name, e.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

// Connected-компонент без props: стан фільтрів живе у store
function FiltersPanel() {
  const filters = useDashboardStore(selectFilters)
  const setFilter = useDashboardStore(selectSetFilter)
  const resetFilters = useDashboardStore(selectResetFilters)

  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <label className="filter-field filter-field--wide">
        <span className="filter-label">Пошук за місцем</span>
        <input
          type="search"
          placeholder="Наприклад: Alaska, Japan..."
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
        />
      </label>

      <SelectField
        name="minMagnitude"
        label="Магнітуда"
        options={magnitudeOptions}
        value={filters.minMagnitude}
        onChange={setFilter}
      />
      <SelectField
        name="days"
        label="Період"
        options={periodOptions}
        value={filters.days}
        onChange={setFilter}
      />
      <SelectField
        name="limit"
        label="Ліміт подій"
        options={limitOptions}
        value={filters.limit}
        onChange={setFilter}
      />

      <button type="button" className="filters-reset" onClick={resetFilters}>
        Скинути фільтри
      </button>
    </form>
  )
}

export default FiltersPanel
