const QUERY_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query'
const DAY_MS = 24 * 60 * 60 * 1000

// "45 km SW of Ridgecrest, CA" -> "Ridgecrest, CA"
function extractRegion(place) {
  if (!place) return 'Невідомо'
  const index = place.lastIndexOf(' of ')
  return index === -1 ? place : place.slice(index + 4)
}

// Перетворюємо GeoJSON-feature USGS у плоский об'єкт для UI
function normalizeFeature(feature) {
  const [longitude, latitude, depthKm] = feature.geometry.coordinates
  const { mag, place, time } = feature.properties

  return {
    id: feature.id,
    place: place ?? 'Невідоме місце',
    region: extractRegion(place),
    magnitude: mag,
    depthKm,
    latitude,
    longitude,
    time,
  }
}

// params: { minMagnitude, days, limit }. Сигнатура (params, signal) підходить для useFetch
export async function fetchEarthquakes({ minMagnitude, days, limit }, signal) {
  const startTime = new Date(Date.now() - days * DAY_MS)
    .toISOString()
    .slice(0, 19)

  const query = new URLSearchParams({
    format: 'geojson',
    starttime: startTime,
    minmagnitude: String(minMagnitude),
    limit: String(limit),
    orderby: 'time',
  })

  const response = await fetch(`${QUERY_URL}?${query}`, { signal })

  if (!response.ok) {
    throw new Error(`Помилка сервера USGS: ${response.status}`)
  }

  const json = await response.json()

  return json.features
    .filter((feature) => feature.properties.mag !== null)
    .map(normalizeFeature)
}
