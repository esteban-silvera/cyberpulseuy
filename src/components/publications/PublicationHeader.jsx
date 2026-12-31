import { CalendarDays } from 'lucide-react'
import SeverityBadge from './incidents/SeverityBadge'
import { formatDate } from '../../utils/formatDate'

function PublicationHeader({
  publication,
  category,
  onSeverityClick,
}) {
  const Icon = category.icon

  const isIncident = publication.category === 'incidents'

  return (
    <header>
      {/* Categoría, identificador y gravedad */}
      <div className="flex flex-wrap items-center
                      justify-between gap-4 mb-6">

        <div className="flex flex-wrap items-center gap-4">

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

        {isIncident && (
          <SeverityBadge
            level={publication.severity?.level}
            onClick={onSeverityClick}
          />
        )}

      </div>

      {/* Título */}
      <h1 className="text-3xl md:text-5xl font-bold
                     text-white mb-6">
        {publication.title}
      </h1>

      {/* Resumen */}
      <p className="text-lg md:text-xl text-slate-300
                    leading-relaxed">
        {publication.summary}
      </p>

      {/* Fecha */}
      {publication.date && (
        <div className="flex items-center gap-3 mt-5
                        text-slate-400">

          <CalendarDays
            size={20}
            className="theme-text shrink-0"
            aria-hidden="true"
          />

          <span className="text-sm md:text-base">
            {isIncident
              ? 'Último comunicado analizado'
              : 'Fecha de publicación'}

            {' · '}

            <time dateTime={publication.date}>
              {formatDate(publication.date)}
            </time>
          </span>

        </div>
      )}
    </header>
  )
}

export default PublicationHeader