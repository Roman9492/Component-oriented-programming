import { Controller } from 'react-hook-form'
import {
  magnitudeOptions,
  periodOptions,
  limitOptions,
} from '../data/filterOptions'

function SelectField({ control, name, label, options }) {
  return (
    <label className="filter-field">
      <span className="filter-label">{label}</span>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <select {...field}>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
      />
    </label>
  )
}

// Presentational: лише поля форми, стан зберігає react-hook-form (control)
function FiltersPanel({ control, onReset }) {
  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <label className="filter-field filter-field--wide">
        <span className="filter-label">Пошук за місцем</span>
        <Controller
          name="search"
          control={control}
          render={({ field }) => (
            <input
              type="search"
              placeholder="Наприклад: Alaska, Japan..."
              {...field}
            />
          )}
        />
      </label>

      <SelectField
        control={control}
        name="minMagnitude"
        label="Магнітуда"
        options={magnitudeOptions}
      />
      <SelectField
        control={control}
        name="days"
        label="Період"
        options={periodOptions}
      />
      <SelectField
        control={control}
        name="limit"
        label="Ліміт подій"
        options={limitOptions}
      />

      <button type="button" className="filters-reset" onClick={onReset}>
        Скинути фільтри
      </button>
    </form>
  )
}

export default FiltersPanel
