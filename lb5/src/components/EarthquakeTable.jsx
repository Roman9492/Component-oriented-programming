import { convertDepth, depthUnitLabel } from '../utils/depth'
import FavoriteButton from './FavoriteButton'

const columns = [
  { key: 'time', label: 'Час' },
  { key: 'magnitude', label: 'Магнітуда' },
  { key: 'place', label: 'Місце' },
  { key: 'region', label: 'Регіон' },
  { key: 'depthKm', label: 'Глибина' },
]

function EarthquakeTable({
  rows,
  sortKey,
  sortDirection,
  onSort,
  onSelect,
  depthUnit,
}) {
  const arrow = sortDirection === 'asc' ? '▲' : '▼'

  return (
    <div className="table-widget">
      <div className="table-scroll">
        <table className="eq-table">
          <thead>
            <tr>
              <th>★</th>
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
                className="row"
                tabIndex={0}
                onClick={() => onSelect(q.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSelect(q.id)
                }}
              >
                <td>
                  <FavoriteButton id={q.id} />
                </td>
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
    </div>
  )
}

export default EarthquakeTable
