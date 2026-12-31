// Validar textos no vacíos
export function isValidString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

// Validar fechas reales en formato YYYY-MM-DD
export function isValidDate(value) {
  if (!isValidString(value)) return false

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }

  const date = new Date(`${value}T00:00:00Z`)

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  )
}

// Validar enlaces HTTP y HTTPS
export function isValidUrl(value) {
  if (!isValidString(value)) return false

  try {
    const url = new URL(value)

    return ['http:', 'https:'].includes(url.protocol)
  } catch {
    return false
  }
}

// Validar objetos
export function isValidObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value)
  )
}

// Validar listas de textos
export function isValidStringArray(value) {
  return Array.isArray(value) && value.every(isValidString)
}

// Validar cantidades enteras no negativas
export function isNonNegativeInteger(value) {
  return Number.isSafeInteger(value) && value >= 0
}