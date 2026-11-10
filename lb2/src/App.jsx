import { useState } from 'react'
import KpiCard from './components/KpiCard'
import Counter from './components/Counter'
import Toggle from './components/Toggle'
import Section from './components/Section'
import EarthquakeTable from './components/EarthquakeTable'
import StatusMessage from './components/StatusMessage'
import { useEarthquakes } from './hooks/useEarthquakes'
import { useSort } from './hooks/useSort'
import { computeStats } from './utils/stats'
import { convertDepth, depthUnitLabel } from './utils/depth'

const unitOptions = [
  { value: 'km', label: 'Кілометри' },
  { value: 'mi', label: 'Милі' },
]

// App виконує роль container: бере дані з хуків і передає їх у presentational-компоненти
function App() {
  const [depthUnit, setDepthUnit] = useState('km')
  const { earthquakes, status, error, reload } = useEarthquakes()
  const { sortedRows, sortKey, sortDirection, toggleSort } = useSort(
    earthquakes,
    'time',
    'desc'
  )

  const stats = computeStats(earthquakes)

  const kpis = [
    {
      id: 'count',
      title: 'Подій за добу',
      value: stats ? stats.count : '—',
    },
    {
      id: 'max',
      title: 'Макс. магнітуда',
      value: stats ? stats.maxMagnitude.toFixed(1) : '—',
    },
    {
      id: 'depth',
      title: 'Середня глибина',
      value: stats ? convertDepth(stats.avgDepthKm, depthUnit).toFixed(1) : '—',
      unit: depthUnitLabel(depthUnit),
    },
  ]

  return (
    <div className="app">
      <h1>Earthquake Dashboard</h1>

      <Section title="Ключові показники">
        <div className="kpi-grid">
          {kpis.map((kpi) => (
            <KpiCard
              key={kpi.id}
              title={kpi.title}
              value={kpi.value}
              unit={kpi.unit}
            />
          ))}
        </div>
      </Section>

      <Section title="Налаштування">
        <div className="controls-grid">
          <Toggle
            label="Одиниці глибини"
            options={unitOptions}
            value={depthUnit}
            onChange={setDepthUnit}
          />
          <Counter label="Порогова магнітуда" initial={3} />
        </div>
      </Section>

      <Section title="Події за останню добу (M 2.5+)">
        {status === 'success' ? (
          <EarthquakeTable
            rows={sortedRows}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={toggleSort}
            depthUnit={depthUnit}
          />
        ) : (
          <StatusMessage type={status} error={error} onRetry={reload} />
        )}
      </Section>
    </div>
  )
}

export default App
