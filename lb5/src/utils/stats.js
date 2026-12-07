export function computeStats(earthquakes) {
  if (earthquakes.length === 0) return null

  const count = earthquakes.length
  const maxMagnitude = Math.max(...earthquakes.map((q) => q.magnitude))
  const avgDepthKm =
    earthquakes.reduce((sum, q) => sum + q.depthKm, 0) / count

  return { count, maxMagnitude, avgDepthKm }
}
