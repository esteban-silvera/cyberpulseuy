import { describe, test } from 'node:test'
import assert from 'node:assert/strict'

import {
  isValidString,
  isValidDate,
  isValidUrl,
  isValidObject,
  isValidStringArray,
  isNonNegativeInteger,
} from '../scripts/validators/validationUtils.js'

// Validación de textos
describe('isValidString', () => {
  test('Acepta textos válidos', () => {
    assert.equal(isValidString('CyberPulseUY'), true)
  })

  test('Rechaza textos vacíos o espacios', () => {
    assert.equal(isValidString(''), false)
    assert.equal(isValidString('   '), false)
  })

  test('Rechaza valores que no sean textos', () => {
    assert.equal(isValidString(null), false)
    assert.equal(isValidString(undefined), false)
    assert.equal(isValidString(123), false)
  })
})

// Validación de fechas
describe('isValidDate', () => {
  test('Acepta fechas válidas', () => {
    assert.equal(isValidDate('2026-05-15'), true)
  })

  test('Acepta el 29 de febrero en años bisiestos', () => {
    assert.equal(isValidDate('2024-02-29'), true)
  })

  test('Rechaza fechas inexistentes', () => {
    assert.equal(isValidDate('2026-02-29'), false)
    assert.equal(isValidDate('2026-02-31'), false)
    assert.equal(isValidDate('2026-13-01'), false)
  })

  test('Rechaza formatos incorrectos', () => {
    assert.equal(isValidDate('15/05/2026'), false)
    assert.equal(isValidDate('2026-5-1'), false)
    assert.equal(isValidDate(''), false)
  })
})

// Validación de enlaces
describe('isValidUrl', () => {
  test('Acepta enlaces HTTP y HTTPS', () => {
    assert.equal(isValidUrl('https://example.com'), true)
    assert.equal(isValidUrl('http://example.com'), true)
  })

  test('Rechaza protocolos no permitidos', () => {
    assert.equal(isValidUrl('ftp://example.com'), false)
    assert.equal(isValidUrl('javascript:void(0)'), false)
  })

  test('Rechaza enlaces incorrectos', () => {
    assert.equal(isValidUrl('texto'), false)
    assert.equal(isValidUrl(''), false)
    assert.equal(isValidUrl(null), false)
  })
})

// Validación de objetos
describe('isValidObject', () => {
  test('Acepta objetos', () => {
    assert.equal(isValidObject({}), true)
  })

  test('Rechaza arrays, números y valores nulos', () => {
    assert.equal(isValidObject([]), false)
    assert.equal(isValidObject(null), false)
    assert.equal(isValidObject(123), false)
  })
})

// Validación de listas
describe('isValidStringArray', () => {
  test('Acepta listas de textos', () => {
    assert.equal(
      isValidStringArray(['Uruguay', 'Biometría']),
      true
    )
  })

  test('Acepta listas vacías', () => {
    assert.equal(isValidStringArray([]), true)
  })

  test('Rechaza listas con elementos inválidos', () => {
    assert.equal(isValidStringArray(['Uruguay', 123]), false)
    assert.equal(isValidStringArray(['']), false)
    assert.equal(isValidStringArray(null), false)
  })
})

// Validación de cantidades
describe('isNonNegativeInteger', () => {
  test('Acepta enteros positivos y cero', () => {
    assert.equal(isNonNegativeInteger(163), true)
    assert.equal(isNonNegativeInteger(0), true)
  })

  test('Rechaza cantidades negativas y decimales', () => {
    assert.equal(isNonNegativeInteger(-1), false)
    assert.equal(isNonNegativeInteger(1.5), false)
  })

  test('Rechaza valores no numéricos', () => {
    assert.equal(isNonNegativeInteger('163'), false)
    assert.equal(isNonNegativeInteger(null), false)
  })
})