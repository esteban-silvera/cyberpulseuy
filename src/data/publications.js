// Importar automáticamente todas las publicaciones
const publicationModules = import.meta.glob(
  './publications/*/*.json',
  {
    eager: true,
    import: 'default',
  }
)

// Convertir las publicaciones en un array
const publications = Object.values(publicationModules)

export default publications