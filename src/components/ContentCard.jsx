import { categories } from '../data/categories'
import { Link } from 'react-router'
function ContentCard({ publication }) {

  const category = categories.find(
    item => item.id === publication.category
  )

  if (!category) return null

  const Icon = category.icon

  const formattedDate = new Date(
    `${publication.date}T00:00:00`
  ).toLocaleDateString('es-UY', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link
      to={`/publicacion/${publication.id}`}
      className="content-card block"
      style={{
        '--category-color': category.color,
      }}
    >

      {/* Encabezado de la tarjeta */}
      <div className="flex items-center justify-between gap-3 mb-4">

        <div
          className="flex items-center gap-2"
          style={{ color: category.textColor ?? category.color }}
        >
          <Icon size={26} aria-hidden="true" />

          <span className="text-sm font-bold uppercase tracking-wider">
            {category.name}
          </span>
        </div>

        <time
          dateTime={publication.date}
          className="text-xs text-slate-400 uppercase"
        >
          {formattedDate}
        </time>

      </div>

      {/* Título */}
      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
        {publication.title}
      </h3>

      {/* Resumen */}
      <p className="text-slate-300 leading-relaxed mb-5">
        {publication.summary}
      </p>

      {/* Etiquetas */}
      <div className="flex flex-wrap gap-2">

        {publication.tags.slice(0, 3).map(tag => (
          <span
            key={tag}
            className="text-xs text-slate-300 bg-slate-800
                       border border-slate-700 rounded-md
                       px-3 py-1"
          >
            {tag}
          </span>
        ))}

      </div>

    </Link>
  )
}

export default ContentCard