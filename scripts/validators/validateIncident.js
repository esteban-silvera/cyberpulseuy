import { severityLevels } from '../../src/data/severityLevels.js'
import { impactStatuses } from '../../src/data/impactStatuses.js'

import {
  isValidString,
  isValidDate,
  isValidUrl,
  isValidObject,
  isValidStringArray,
  isNonNegativeInteger,
} from './validationUtils.js'

const validSeverityLevels = new Set(
  Object.keys(severityLevels)
)

const validImpactStatuses = new Set(
  Object.keys(impactStatuses)
)

const impactDimensions = [
  'confidentiality',
  'integrity',
  'availability',
]

export function validateIncident(publication, report) {
  // Información general
  const requiredFields = {
    organization: 'Organización',
    country: 'País',
    sector: 'Sector',
    incidentType: 'Tipo de incidente',
  }

  for (const [field, label] of Object.entries(requiredFields)) {
    if (!isValidString(publication[field])) {
      report(`${label}: campo obligatorio.`)
    }
  }

  // Evaluación de gravedad
  const { severity } = publication

  if (!isValidObject(severity)) {
    report('La evaluación de gravedad es obligatoria.')
  } else {
    if (!validSeverityLevels.has(severity.level)) {
      report(`Nivel de gravedad inválido: ${severity.level}`)
    } else if (
      severity.level !== 'unassessed' &&
      !isValidString(severity.justification)
    ) {
      report('La gravedad asignada requiere una justificación.')
    }

    if (
      severity.justification !== undefined &&
      typeof severity.justification !== 'string'
    ) {
      report('La justificación debe ser un texto.')
    }

    if (!isValidString(severity.assessedBy)) {
      report('Debe indicarse el responsable de la evaluación.')
    }
  }

  // Análisis de impacto
  const { impact } = publication

  if (!isValidObject(impact)) {
    report('El análisis de impacto es obligatorio.')
  } else {
    for (const dimension of impactDimensions) {
      const assessment = impact[dimension]

      if (!isValidObject(assessment)) {
        report(`Falta la dimensión de impacto: ${dimension}`)
        continue
      }

      if (!validImpactStatuses.has(assessment.status)) {
        report(
          `Estado de impacto inválido en ${dimension}: ${assessment.status}`
        )
      }

      if (
        assessment.status !== 'unknown' &&
        !isValidString(assessment.description)
      ) {
        report(
          `Debe incluirse una descripción del impacto en ${dimension}.`
        )
      }

      if (
        assessment.description !== undefined &&
        typeof assessment.description !== 'string'
      ) {
        report(`La descripción de ${dimension} debe ser un texto.`)
      }
    }

    // Cantidad de usuarios potencialmente afectados
    const affectedUsers = impact.potentiallyAffectedUsersMax

    if (
      affectedUsers !== null &&
      !isNonNegativeInteger(affectedUsers)
    ) {
      report(
        'La cantidad de afectados debe ser un entero no negativo o null.'
      )
    }

    // Datos potencialmente afectados
    if (!isValidStringArray(impact.potentiallyAffectedData)) {
      report(
        'Los datos potencialmente afectados deben ser una lista de textos.'
      )
    }
  }

  // Cronología
  if (!Array.isArray(publication.timeline)) {
    report('La cronología debe ser un array.')
  } else {
    publication.timeline.forEach((event, index) => {
      const position = index + 1

      if (!isValidObject(event)) {
        report(`Evento ${position}: estructura inválida.`)
        return
      }

      if (!isValidDate(event.date)) {
        report(`Evento ${position}: fecha inválida.`)
      }

      if (!isValidString(event.description)) {
        report(`Evento ${position}: descripción obligatoria.`)
      }
    })
  }

  // Listas de información
  const listFields = [
    'confirmedFacts',
    'unconfirmedInformation',
    'recommendations',
  ]

  for (const field of listFields) {
    if (!isValidStringArray(publication[field])) {
      report(`${field} debe ser una lista de textos válidos.`)
    }
  }

  // Fuentes consultadas
  const { sources } = publication

  if (!Array.isArray(sources) || sources.length === 0) {
    report('El incidente debe incluir al menos una fuente.')
  } else {
    sources.forEach((source, index) => {
      const position = index + 1

      if (!isValidObject(source)) {
        report(`Fuente ${position}: estructura inválida.`)
        return
      }

      if (!isValidString(source.name)) {
        report(`Fuente ${position}: nombre obligatorio.`)
      }

      if (!isValidUrl(source.url)) {
        report(`Fuente ${position}: URL inválida.`)
      }

      if (source.date !== undefined && !isValidDate(source.date)) {
        report(`Fuente ${position}: fecha inválida.`)
      }
    })
  }
}