const FEED_URL =
  'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson'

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

export async function fetchEarthquakes(signal) {
  const response = await fetch(FEED_URL, { signal })

  if (!response.ok) {
    throw new Error(`Помилка сервера USGS: ${response.status}`)
  }

  const json = await response.json()

  return json.features
    .filter((feature) => feature.properties.mag !== null)
    .map(normalizeFeature)
}
