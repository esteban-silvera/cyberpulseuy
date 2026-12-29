import Hero from '../components/Hero'
import CategoryFilter from '../components/CategoryFilter'
import ContentCard from '../components/ContentCard'

import publications from '../data/publications.json'

function Home({
  selectedCategory,
  onSelectCategory,
  themeColor,
}) {

  // Filtrar publicaciones por categoría
  const filteredPublications = publications.filter(
    publication =>
      selectedCategory === 'all' ||
      publication.category === selectedCategory
  )

  return (
    <main>

      {/* Encabezado principal */}
      <Hero themeColor={themeColor} />

      {/* Filtros de categorías */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />

      {/* Publicaciones */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
          Última actividad
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {filteredPublications.map(publication => (
            <ContentCard
              key={publication.id}
              publication={publication}
            />
          ))}

        </div>

        {/* Sin resultados */}
        {filteredPublications.length === 0 && (
          <p
            className="text-center text-slate-400 py-12"
            role="status"
          >
            Todavía no hay publicaciones en esta categoría.
          </p>
        )}

      </section>

    </main>
  )
}

export default Home