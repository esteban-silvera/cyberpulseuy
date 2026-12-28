import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NetworkBackground from './components/NetworkBackground'
import CategoryFilter from './components/CategoryFilter'
import ContentCard from './components/ContentCard'
import { categories } from './data/categories'

import publications from './data/publications.json'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  // Obtener la categoría activa
  const activeCategory = categories.find(
    category => category.id === selectedCategory
  )

  // Obtener el color del tema
  const themeColor = activeCategory?.color ?? '#22D3EE'
  const themeTextColor = activeCategory?.textColor ?? themeColor

  // Filtrar publicaciones por categoría
  const filteredPublications = publications.filter(
    publication =>
      selectedCategory === 'all' ||
      publication.category === selectedCategory
  )

  return (
    <div
      className="relative min-h-screen bg-[#080D17]"
      style={{
        '--theme-color': themeColor,
        '--theme-text-color': themeTextColor,
      }}
    >

      {/* Fondo animado */}
      <NetworkBackground themeColor={themeColor} />


      {/* Contenido principal */}
      <div className="relative z-10">

        <Navbar />

        <main>

          <Hero themeColor={themeColor} />

          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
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

      </div>
    </div>
  )
}

export default App