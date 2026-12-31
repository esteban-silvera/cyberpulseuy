export function formatDate(date, format = 'long') {
  if (!date) return 'Fecha no disponible'

  const parsedDate = new Date(`${date}T00:00:00`)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Fecha no válida'
  }

  const formats = {
    long: {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
    short: {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    },
    numeric: {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    },
  }

  return parsedDate.toLocaleDateString(
    'es-UY',
    formats[format] ?? formats.long
  )
}