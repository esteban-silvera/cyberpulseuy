import { describe, test } from 'node:test'
import assert from 'node:assert/strict'

import {
  validateIncident,
} from '../scripts/validators/validateIncident.js'

// Generar un incidente válido e independiente para cada prueba
function createValidIncident() {
  return {
    organization: 'Organización de prueba',
    country: 'Uruguay',
    sector: 'Tecnología',
    incidentType: 'Acceso no autorizado',

    severity: {
      level: 'unassessed',
      justification: '',
      assessedBy: 'CyberPulseUY',
    },

    impact: {
      potentiallyAffectedUsersMax: null,
      potentiallyAffectedData: [],

      confidentiality: {
        status: 'unknown',
        description: '',
      },

      integrity: {
        status: 'unknown',
        description: '',
      },

      availability: {
        status: 'unknown',
        description: '',
      },
    },

    timeline: [],
    confirmedFacts: [],
    unconfirmedInformation: [],
    recommendations: [],

    sources: [
      {
        name: 'Fuente de prueba',
        date: '2026-05-15',
        url: 'https://example.com',
      },
    ],
  }
}

// Ejecutar el validador y recoger los errores
function getErrors(incident) {
  const errors = []

  validateIncident(incident, message => {
    errors.push(message)
  })

  return errors
}

// Información general
describe('Información general del incidente', () => {
  test('Acepta un incidente válido', () => {
    const incident = createValidIncident()

    assert.deepEqual(getErrors(incident), [])
  })

  test('Rechaza una organización vacía', () => {
    const incident = createValidIncident()

    incident.organization = ''

    assert.match(getErrors(incident).join(' '), /Organización/)
  })

  test('Rechaza un incidente sin país', () => {
    const incident = createValidIncident()

    delete incident.country

    assert.match(getErrors(incident).join(' '), /País/)
  })
})

// Gravedad
describe('Evaluación de gravedad', () => {
  test('Acepta gravedad sin evaluar', () => {
    const incident = createValidIncident()

    assert.deepEqual(getErrors(incident), [])
  })

  test('Rechaza niveles de gravedad inexistentes', () => {
    const incident = createValidIncident()

    incident.severity.level = 'extreme'

    assert.match(
      getErrors(incident).join(' '),
      /Nivel de gravedad inválido/
    )
  })

  test('Rechaza gravedad crítica sin justificación', () => {
    const incident = createValidIncident()

    incident.severity.level = 'critical'

    assert.match(
      getErrors(incident).join(' '),
      /requiere una justificación/
    )
  })

  test('Acepta gravedad crítica justificada', () => {
    const incident = createValidIncident()

    incident.severity.level = 'critical'
    incident.severity.justification = 'Justificación de prueba.'

    assert.deepEqual(getErrors(incident), [])
  })

  test('Rechaza una evaluación sin responsable', () => {
    const incident = createValidIncident()

    incident.severity.assessedBy = ''

    assert.match(
      getErrors(incident).join(' '),
      /responsable/
    )
  })
})

// Análisis de impacto CIA
describe('Análisis de impacto CIA', () => {
  test('Rechaza estados de impacto inexistentes', () => {
    const incident = createValidIncident()

    incident.impact.confidentiality.status = 'invalid'

    assert.match(
      getErrors(incident).join(' '),
      /Estado de impacto inválido/
    )
  })

  test('Rechaza impacto confirmado sin descripción', () => {
    const incident = createValidIncident()

    incident.impact.integrity.status = 'confirmed'

    assert.match(
      getErrors(incident).join(' '),
      /descripción del impacto/
    )
  })

  test('Rechaza dimensiones ausentes', () => {
    const incident = createValidIncident()

    delete incident.impact.availability

    assert.match(
      getErrors(incident).join(' '),
      /Falta la dimensión/
    )
  })

  test('Acepta una cantidad desconocida de afectados', () => {
    const incident = createValidIncident()

    incident.impact.potentiallyAffectedUsersMax = null

    assert.deepEqual(getErrors(incident), [])
  })

  test('Rechaza cantidades negativas de afectados', () => {
    const incident = createValidIncident()

    incident.impact.potentiallyAffectedUsersMax = -50

    assert.match(
      getErrors(incident).join(' '),
      /cantidad de afectados/
    )
  })
})

// Cronología
describe('Cronología del incidente', () => {
  test('Acepta una cronología vacía', () => {
    const incident = createValidIncident()

    assert.deepEqual(getErrors(incident), [])
  })

  test('Rechaza acontecimientos con fechas inexistentes', () => {
    const incident = createValidIncident()

    incident.timeline.push({
      date: '2026-02-31',
      description: 'Evento de prueba',
    })

    assert.match(
      getErrors(incident).join(' '),
      /fecha inválida/
    )
  })

  test('Rechaza acontecimientos sin descripción', () => {
    const incident = createValidIncident()

    incident.timeline.push({
      date: '2026-05-15',
      description: '',
    })

    assert.match(
      getErrors(incident).join(' '),
      /descripción obligatoria/
    )
  })
})

// Fuentes
describe('Fuentes consultadas', () => {
  test('Rechaza incidentes sin fuentes', () => {
    const incident = createValidIncident()

    incident.sources = []

    assert.match(
      getErrors(incident).join(' '),
      /al menos una fuente/
    )
  })

  test('Rechaza fuentes con enlaces inválidos', () => {
    const incident = createValidIncident()

    incident.sources[0].url = 'enlace-invalido'

    assert.match(
      getErrors(incident).join(' '),
      /URL inválida/
    )
  })

  test('Rechaza fuentes sin nombre', () => {
    const incident = createValidIncident()

    incident.sources[0].name = ''

    assert.match(
      getErrors(incident).join(' '),
      /nombre obligatorio/
    )
  })

  test('Acepta fuentes sin fecha', () => {
    const incident = createValidIncident()

    delete incident.sources[0].date

    assert.deepEqual(getErrors(incident), [])
  })
})