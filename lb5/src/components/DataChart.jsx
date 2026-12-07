import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const COLOR = '#2563eb'

// Тип графіка задається через props: однакові дані, різна візуалізація
const charts = {
  bar: { Chart: BarChart, Series: Bar, props: { fill: COLOR } },
  line: {
    Chart: LineChart,
    Series: Line,
    props: { stroke: COLOR, strokeWidth: 2, type: 'monotone' },
  },
  area: {
    Chart: AreaChart,
    Series: Area,
    props: { stroke: COLOR, fill: COLOR, fillOpacity: 0.3, type: 'monotone' },
  },
}

const axisTick = { fill: 'var(--muted)', fontSize: 12 }

const tooltipStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border-soft)',
  borderRadius: 8,
  color: 'var(--text)',
}

function DataChart({ type, data, xKey, yKey, height = 280 }) {
  const { Chart, Series, props } = charts[type] ?? charts.bar

  return (
    <div className="chart-widget">
      <ResponsiveContainer width="100%" height={height}>
        <Chart data={data}>
          <CartesianGrid stroke="var(--border-soft)" strokeDasharray="3 3" />
          <XAxis dataKey={xKey} tick={axisTick} />
          <YAxis allowDecimals={false} tick={axisTick} />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: 'var(--text)' }}
            cursor={{ fill: 'var(--row-hover)', opacity: 0.4 }}
          />
          <Series dataKey={yKey} name="Подій" {...props} />
        </Chart>
      </ResponsiveContainer>
    </div>
  )
}

export default DataChart
