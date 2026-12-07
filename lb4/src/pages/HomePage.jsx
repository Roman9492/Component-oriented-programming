import { useState } from 'react'
import { useNavigate } from 'react-router'
import KpiCard from '../components/KpiCard'
import Counter from '../components/Counter'
import Toggle from '../components/Toggle'
import Section from '../components/Section'
import EarthquakeTable from '../components/EarthquakeTable'
import StatusMessage from '../components/StatusMessage'
import FiltersPanel from '../components/FiltersPanel'
import { useFiltersContext } from '../hooks/useFiltersContext'
import { useEarthquakes } from '../hooks/useEarthquakes'
import { useSort } from '../hooks/useSort'
import { computeStats } from '../utils/stats'
import { convertDepth, depthUnitLabel } from '../utils/depth'
import { periodOptions } from '../data/filterOptions'

const unitOptions = [
  { value: 'km', label: 'Кілометри' },
  { value: 'mi', label: 'Милі' },
]

function HomePage() {
  const navigate = useNavigate()
  const [depthUnit, setDepthUnit] = useState('km')
  const { control, values, resetFilters } = useFiltersContext()
  const { earthquakes, loading, error, isEmpty, reload, applied } =
    useEarthquakes(values)
  const { sortedRows, sortKey, sortDirection, toggleSort } = useSort(
    earthquakes,
    'time',
    'desc'
  )

  const stats = computeStats(earthquakes)
  const periodLabel =
    periodOptions.find((option) => option.value === applied.days)?.label ?? ''

  const kpis = [
    {
      id: 'count',
      title: `Подій ${periodLabel.toLowerCase()}`,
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

  const handleSelect = (id) => navigate(`/earthquake/${id}`)

  let content
  if (loading) {
    content = <StatusMessage type="loading" />
  } else if (error) {
    content = <StatusMessage type="error" error={error} onRetry={reload} />
  } else if (isEmpty) {
    content = <StatusMessage type="empty" />
  } else {
    content = (
      <EarthquakeTable
        rows={sortedRows}
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={toggleSort}
        onSelect={handleSelect}
        depthUnit={depthUnit}
      />
    )
  }

  return (
    <>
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

      <Section title="Фільтри">
        <FiltersPanel control={control} onReset={resetFilters} />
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

      <Section title="Події">{content}</Section>
    </>
  )
}

export default HomePage
