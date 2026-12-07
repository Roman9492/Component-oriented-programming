const KM_TO_MILES = 0.621371

export function convertDepth(km, unit) {
  return unit === 'km' ? km : km * KM_TO_MILES
}

export function depthUnitLabel(unit) {
  return unit === 'km' ? 'км' : 'миль'
}