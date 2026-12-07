import { convertDepth } from '../utils/depth'
import { formatDateTime, orDash } from '../utils/format'

function EarthquakeDetails({ earthquake }) {
  const q = earthquake

  const rows = [
    {
      label: 'Магнітуда',
      value: `${orDash(q.magnitude)}${q.magType ? ` (${q.magType})` : ''}`,
    },
    { label: 'Регіон', value: q.region },
    { label: 'Час події', value: formatDateTime(q.time) },
    { label: 'Оновлено', value: formatDateTime(q.updated) },
    {
      label: 'Глибина',
      value: `${q.depthKm.toFixed(1)} км (${convertDepth(q.depthKm, 'mi').toFixed(1)} миль)`,
    },
    { label: 'Координати', value: `${q.latitude}, ${q.longitude}` },
    { label: 'Тип події', value: orDash(q.type) },
    { label: 'Статус', value: orDash(q.status) },
    { label: 'Цунамі', value: q.tsunami ? 'Так' : 'Ні' },
    { label: 'Значущість (sig)', value: orDash(q.significance) },
    { label: 'Повідомлень «відчули»', value: orDash(q.felt) },
    { label: 'Рівень оповіщення', value: orDash(q.alert) },
    { label: 'Станцій у розрахунку', value: orDash(q.stations) },
    { label: 'Азимутальний пропуск', value: orDash(q.gap, '°') },
    { label: 'Мережа', value: orDash(q.network) },
  ]

  return (
    <article className="details-card">
      <h2>M {orDash(q.magnitude)}</h2>
      <p className="details-sub">{q.place}</p>

      <dl className="details-list">
        {rows.map((row) => (
          <div key={row.label} className="details-row">
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>

      {q.url && (
        <a
          className="details-link"
          href={q.url}
          target="_blank"
          rel="noreferrer"
        >
          Сторінка події на USGS
        </a>
      )}
    </article>
  )
}

export default EarthquakeDetails
