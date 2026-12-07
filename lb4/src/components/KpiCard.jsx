function KpiCard({ title, value, change, unit = '' }) {
  const hasChange = typeof change === 'number'
  const isPositive = hasChange && change >= 0
  const changeClass = isPositive
    ? 'kpi-change kpi-change--up'
    : 'kpi-change kpi-change--down'

  return (
    <div className="kpi-card">
      <span className="kpi-title">{title}</span>
      <span className="kpi-value">
        {value}
        {unit && <small> {unit}</small>}
      </span>
      {hasChange && (
        <span className={changeClass}>
          {isPositive ? '+' : ''}
          {change}%
        </span>
      )}
    </div>
  )
}

export default KpiCard
