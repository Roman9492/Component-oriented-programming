// Початкові значення форми фільтрів (select-и працюють зі строками)
export const defaultFilters = {
  search: '',
  minMagnitude: '2.5',
  days: '1',
  limit: '100',
}

export const magnitudeOptions = [
  { value: '2.5', label: 'від 2.5' },
  { value: '3', label: 'від 3' },
  { value: '4', label: 'від 4' },
  { value: '5', label: 'від 5' },
  { value: '6', label: 'від 6' },
]

export const periodOptions = [
  { value: '1', label: 'За добу' },
  { value: '7', label: 'За 7 діб' },
  { value: '30', label: 'За 30 діб' },
]

export const limitOptions = [
  { value: '20', label: '20' },
  { value: '50', label: '50' },
  { value: '100', label: '100' },
  { value: '200', label: '200' },
]
