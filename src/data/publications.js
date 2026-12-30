// Importar automáticamente todas las publicaciones
const publicationModules = import.meta.glob(
  './publications/*/*.json',
  {
    eager: true,
    import: 'default',
  }
)

// Ordenar publicaciones de más reciente a más antigua
const publications = Object.values(publicationModules)
  .sort((a, b) => {
    const dateComparison = b.date.localeCompare(a.date)

    if (dateComparison !== 0) {
      return dateComparison
    }

    // Desempatar mediante el identificador
    return a.id.localeCompare(b.id)
  })

export default publications