import { useState } from 'react'
import KpiCard from './components/KpiCard'
import Counter from './components/Counter'
import Toggle from './components/Toggle'
import FilteredList from './components/FilteredList'
import Section from './components/Section'
import { mockEarthquakes, magnitudeCategories } from './data/mockEarthquakes'
import { convertDepth, depthUnitLabel } from './utils/depth'

const unitOptions = [
  { value: 'km', label: 'Кілометри' },
  { value: 'mi', label: 'Милі' },
]

const totalCount = mockEarthquakes.length
const maxMagnitude = Math.max(...mockEarthquakes.map((q) => q.magnitude))
const avgDepthKm =
  mockEarthquakes.reduce((sum, q) => sum + q.depthKm, 0) / totalCount

function App() {
  const [depthUnit, setDepthUnit] = useState('km')

  const kpis = [
    { id: 'count', title: 'Подій за добу', value: totalCount, change: 3.2 },
    { id: 'max', title: 'Макс. магнітуда', value: maxMagnitude, change: -1.5 },
    {
      id: 'depth',
      title: 'Середня глибина',
      value: convertDepth(avgDepthKm, depthUnit).toFixed(1),
      change: 0.8,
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
              change={kpi.change}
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

      <Section title="Події">
        <FilteredList
          items={mockEarthquakes}
          categories={magnitudeCategories}
          depthUnit={depthUnit}
        />
      </Section>
    </div>
  )
}

export default App