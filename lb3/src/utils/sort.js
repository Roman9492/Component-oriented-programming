export function sortRows(rows, key, direction) {
  const factor = direction === 'asc' ? 1 : -1

  // [...rows] створює копію, тому вихідний масив не мутується
  return [...rows].sort((a, b) => {
    const first = a[key]
    const second = b[key]

    if (typeof first === 'string') {
      return first.localeCompare(second) * factor
    }
    return (first - second) * factor
  })
}
