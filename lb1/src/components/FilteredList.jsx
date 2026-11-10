import { useState } from 'react'
import { convertDepth, depthUnitLabel } from '../utils/depth'

function FilteredList({ items, categories, depthUnit }) {
  const [category, setCategory] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  const activeCategory = categories.find((c) => c.value === category)

  const filtered = items.filter(
    (q) => q.magnitude >= activeCategory.min && q.magnitude < activeCategory.max
  )

  const selected = filtered.find((q) => q.id === selectedId) ?? null

  const handleSelect = (id) => {
    setSelectedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="list-widget">
      <label className="list-filter">
        Категорія магнітуди:
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </label>

      {filtered.length === 0 ? (
        <p className="list-empty">Подій у цій категорії немає</p>
      ) : (
        <ul className="list">
          {filtered.map((q) => (
            <li key={q.id}>
              <button
                className={
                  q.id === selectedId
                    ? 'list-item list-item--active'
                    : 'list-item'
                }
                onClick={() => handleSelect(q.id)}
              >
                <span className="list-mag">M {q.magnitude.toFixed(1)}</span>
                <span className="list-place">{q.place}</span>
                <span className="list-time">
                  {new Date(q.time).toLocaleString('uk-UA')}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <div className="details">
          <h3>Деталі події</h3>
          <p>Регіон: {selected.region}</p>
          <p>
            Глибина: {convertDepth(selected.depthKm, depthUnit).toFixed(1)}{' '}
            {depthUnitLabel(depthUnit)}
          </p>
          <p>
            Координати: {selected.latitude}, {selected.longitude}
          </p>
        </div>
      )}
    </div>
  )
}

export default FilteredList