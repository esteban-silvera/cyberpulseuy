import { Link, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'

import publications from '../data/publications.json'
import { categories } from '../data/categories'

import NotFound from './NotFound'

function PublicationDetail() {
  const { id } = useParams()

  // Buscar la publicación correspondiente
  const publication = publications.find(
    item => item.id === id
  )

  // Si la publicación no existe, mostrar error 404
  if (!publication) {
    return <NotFound />
  }

  // Obtener la categoría
  const category = categories.find(
    item => item.id === publication.category
  )

  if (!category) {
    return <NotFound />
  }

  const Icon = category.icon

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">

      {/* Volver al inicio */}
      <Link
        to="/"
        className="inline-flex items-center gap-2
                   text-slate-400 hover:text-white
                   transition-colors mb-10"
      >
        <ArrowLeft size={20} />
        Volver al observatorio
      </Link>

      {/* Categoría e identificador */}
      <div className="flex flex-wrap items-center gap-4 mb-6">

        <div
          className="flex items-center gap-2 font-bold uppercase"
          style={{
            color: category.textColor ?? category.color,
          }}
        >
          <Icon size={24} aria-hidden="true" />
          {category.name}
        </div>

        <span className="font-mono text-sm text-slate-400">
          {publication.id}
        </span>

      </div>

      {/* Título */}
      <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
        {publication.title}
      </h1>

      {/* Resumen */}
      <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
        {publication.summary}
      </p>

    </main>
  )
}

export default PublicationDetail