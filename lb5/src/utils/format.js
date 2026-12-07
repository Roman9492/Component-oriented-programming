export function orDash(value, suffix = '') {
  return value === null || value === undefined ? '—' : `${value}${suffix}`
}

export function formatDateTime(timestamp) {
  return timestamp ? new Date(timestamp).toLocaleString('uk-UA') : '—'
}
