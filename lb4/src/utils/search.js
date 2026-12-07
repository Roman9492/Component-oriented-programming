export function filterBySearch(rows, query) {
  const text = (query ?? '').trim().toLowerCase()
  if (text === '') return rows

  return rows.filter(
    (q) =>
      q.place.toLowerCase().includes(text) ||
      q.region.toLowerCase().includes(text)
  )
}
