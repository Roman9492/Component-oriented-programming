import { useState } from 'react'
import { convertDepth, depthUnitLabel } from '../utils/depth'

const columns = [
  { key: 'time', label: 'Час' },
  { key: 'magnitude', label: 'Магнітуда' },
  { key: 'place', label: 'Місце' },
  { key: 'region', label: 'Регіон' },
  { key: 'depthKm', label: 'Глибина' },
]

// Presentational-компонент: лише відображає дані з props
function EarthquakeTable({ rows, sortKey, sortDirection, onSort, depthUnit }) {
  const [selectedId, setSelectedId] = useState(null)

  const selected = rows.find((q) => q.id === selectedId) ?? null
  const arrow = sortDirection === 'asc' ? '▲' : '▼'

  const handleSelect = (id) => {
    setSelectedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="table-widget">
      <div className="table-scroll">
        <table className="eq-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  aria-sort={
                    col.key === sortKey
                      ? sortDirection === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                >
                  <button className="sort-btn" onClick={() => onSort(col.key)}>
                    {col.label} {col.key === sortKey && arrow}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((q) => (
              <tr
                key={q.id}
                className={q.id === selectedId ? 'row row--active' : 'row'}
                onClick={() => handleSelect(q.id)}
              >
                <td>{new Date(q.time).toLocaleString('uk-UA')}</td>
                <td className="cell-mag">M {q.magnitude.toFixed(1)}</td>
                <td>{q.place}</td>
                <td>{q.region}</td>
                <td>
                  {convertDepth(q.depthKm, depthUnit).toFixed(1)}{' '}
                  {depthUnitLabel(depthUnit)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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

export default EarthquakeTable
