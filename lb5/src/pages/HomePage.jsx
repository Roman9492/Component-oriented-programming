import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import KpiCard from '../components/KpiCard'
import Counter from '../components/Counter'
import Toggle from '../components/Toggle'
import Section from '../components/Section'
import EarthquakeTable from '../components/EarthquakeTable'
import StatusMessage from '../components/StatusMessage'
import FiltersPanel from '../components/FiltersPanel'
import DataChart from '../components/DataChart'
import { useDashboardStore } from '../store/useDashboardStore'
import {
  selectFilters,
  selectChartType,
  selectSetChartType,
} from '../store/selectors'
import { useEarthquakes } from '../hooks/useEarthquakes'
import { useSort } from '../hooks/useSort'
import { computeStats } from '../utils/stats'
import { convertDepth, depthUnitLabel } from '../utils/depth'
import { buildMagnitudeDistribution } from '../utils/chartData'
import { periodOptions } from '../data/filterOptions'
import { chartTypeOptions } from '../data/chartOptions'

const unitOptions = [
  { value: 'km', label: 'Кілометри' },
  { value: 'mi', label: 'Милі' },
]

// Головна сторінка: фільтри й тип графіка беруться зі store через селектори
function HomePage() {
  const navigate = useNavigate()
  const [depthUnit, setDepthUnit] = useState('km')
  const filters = useDashboardStore(selectFilters)
  const chartType = useDashboardStore(selectChartType)
  const setChartType = useDashboardStore(selectSetChartType)
  const { earthquakes, loading, error, isEmpty, reload, applied } =
    useEarthquakes(filters)
  const { sortedRows, sortKey, sortDirection, toggleSort } = useSort(
    earthquakes,
    'time',
    'desc'
  )

  const stats = computeStats(earthquakes)
  const distribution = useMemo(
    () => buildMagnitudeDistribution(earthquakes),
    [earthquakes]
  )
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

  let statusMessage = null
  if (loading) {
    statusMessage = <StatusMessage type="loading" />
  } else if (error) {
    statusMessage = <StatusMessage type="error" error={error} onRetry={reload} />
  } else if (isEmpty) {
    statusMessage = <StatusMessage type="empty" />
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
        <FiltersPanel />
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

      <Section title="Розподіл за магнітудою">
        <Toggle
          label="Тип графіка"
          options={chartTypeOptions}
          value={chartType}
          onChange={setChartType}
        />
        {statusMessage ?? (
          <DataChart
            type={chartType}
            data={distribution}
            xKey="label"
            yKey="count"
          />
        )}
      </Section>

      <Section title="Події">
        {statusMessage ?? (
          <EarthquakeTable
            rows={sortedRows}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={toggleSort}
            onSelect={handleSelect}
            depthUnit={depthUnit}
          />
        )}
      </Section>
    </>
  )
}

export default HomePage
