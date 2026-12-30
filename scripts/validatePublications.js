import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { categories } from '../src/data/categories.js'

const publicationsDirectory = fileURLToPath(
  new URL('../src/data/publications/', import.meta.url)
)

const validCategories = new Set(
  categories
    .map(category => category.id)
    .filter(id => id !== 'all')
)

const publicationIds = new Set()
const errors = []

let totalPublications = 0

function isValidString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidDate(value) {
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

function validatePublication(publication, file, folder) {
  const location = `${folder}/${file}`

  function report(message) {
    errors.push(`${location}: ${message}`)
  }

  if (
    !publication ||
    typeof publication !== 'object' ||
    Array.isArray(publication)
  ) {
    report('La publicación debe ser un objeto JSON.')
    return
  }

  const { id, title, category, date, summary, tags } = publication

  // Validar identificador
  if (!isValidString(id)) {
    report('El identificador es obligatorio.')
  } else {
    if (publicationIds.has(id)) {
      report(`Identificador duplicado: ${id}`)
    }

    publicationIds.add(id)

    if (file !== `${id}.json`) {
      report('El nombre del archivo no coincide con el ID.')
    }
  }

  // Validar categoría
  if (!validCategories.has(category)) {
    report(`Categoría inválida: ${category}`)
  }

  if (category !== folder) {
    report('La categoría no coincide con la carpeta.')
  }

  // Validar título
  if (!isValidString(title)) {
    report('El título es obligatorio.')
  }

  // Validar resumen
  if (!isValidString(summary)) {
    report('El resumen es obligatorio.')
  }

  // Validar fecha
  if (!isValidDate(date)) {
    report('Fecha inválida. Utilizar YYYY-MM-DD.')
  }

  // Validar etiquetas
  if (!Array.isArray(tags) || !tags.every(isValidString)) {
    report('Las etiquetas deben ser un array de textos válidos.')
  }
}

// Recorrer las carpetas de publicaciones
const folders = fs.readdirSync(publicationsDirectory, {
  withFileTypes: true,
})

for (const folder of folders) {
  if (!folder.isDirectory()) continue

  const folderPath = path.join(
    publicationsDirectory,
    folder.name
  )

  const files = fs.readdirSync(folderPath, {
    withFileTypes: true,
  })

  for (const file of files) {
    if (!file.isFile() || !file.name.endsWith('.json')) {
      continue
    }

    totalPublications++

    const filePath = path.join(folderPath, file.name)

    try {
      const content = fs.readFileSync(filePath, 'utf8')
      const publication = JSON.parse(content.replace(/^\uFEFF/, ''))

      validatePublication(
        publication,
        file.name,
        folder.name
      )
    } catch (error) {
      errors.push(
        `${folder.name}/${file.name}: ${error.message}`
      )
    }
  }
}

// Mostrar resultados
console.log('\nCyberPulseUY - Validación de publicaciones')
console.log(`Publicaciones encontradas: ${totalPublications}`)

if (totalPublications === 0) {
  errors.push('No se encontraron publicaciones.')
}

if (errors.length > 0) {
  console.error('\nErrores encontrados:')

  for (const error of errors) {
    console.error(`- ${error}`)
  }

  process.exitCode = 1
} else {
  console.log('Todas las publicaciones son válidas.\n')
}