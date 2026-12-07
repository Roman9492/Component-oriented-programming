const QUERY_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query'
const DAY_MS = 24 * 60 * 60 * 1000

function extractRegion(place) {
  if (!place) return 'Невідомо'
  const index = place.lastIndexOf(' of ')
  return index === -1 ? place : place.slice(index + 4)
}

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

function normalizeDetails(feature) {
  const { magType, status, type, tsunami, felt, alert, sig, updated, url, net, nst, gap } =
    feature.properties

  return {
    ...normalizeFeature(feature),
    magType,
    status,
    type,
    tsunami,
    felt,
    alert,
    significance: sig,
    updated,
    url,
    network: net,
    stations: nst,
    gap,
  }
}

export async function fetchEarthquakeById({ id }, signal) {
  const query = new URLSearchParams({ format: 'geojson', eventid: id })
  const response = await fetch(`${QUERY_URL}?${query}`, { signal })

  if ([204, 400, 404].includes(response.status)) return null

  if (!response.ok) {
    throw new Error(`Помилка сервера USGS: ${response.status}`)
  }

  const feature = await response.json()
  if (!feature || !feature.geometry) return null

  return normalizeDetails(feature)
}
