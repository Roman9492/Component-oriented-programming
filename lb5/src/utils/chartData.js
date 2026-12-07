const BUCKETS = [
  { label: '< 3', min: 0, max: 3 },
  { label: '3–4', min: 3, max: 4 },
  { label: '4–5', min: 4, max: 5 },
  { label: '5–6', min: 5, max: 6 },
  { label: '6+', min: 6, max: Infinity },
]

export function buildMagnitudeDistribution(earthquakes) {
  return BUCKETS.map((bucket) => ({
    label: bucket.label,
    count: earthquakes.filter(
      (q) => q.magnitude >= bucket.min && q.magnitude < bucket.max
    ).length,
  }))
}
