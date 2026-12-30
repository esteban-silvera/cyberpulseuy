import { Clock3 } from 'lucide-react'
import { formatDate } from '../../../utils/formatDate'

function IncidentTimeline({ timeline = [] }) {

    // Ocultar la sección si no existen acontecimientos
    if (!timeline.length) return null

    // Ordenar acontecimientos cronológicamente
    const sortedTimeline = [...timeline].sort(
        (a, b) => a.date.localeCompare(b.date)
    )

    return (
        <section className="mt-12">

            {/* Encabezado */}
            <div className="flex items-center gap-3 mb-8">

                <Clock3
                    size={26}
                    className="theme-text"
                    aria-hidden="true"
                />

                <h2 className="text-2xl font-bold text-white">
                    Cronología de acontecimientos
                </h2>

            </div>

            {/* Línea temporal */}
            <ol className="timeline">

                {sortedTimeline.map((event, index) => (

                    <li
                        key={`${event.date}-${index}`}
                        className="timeline-item"
                    >

                        {/* Indicador luminoso */}
                        <span
                            className="timeline-dot"
                            aria-hidden="true"
                        />

                        {/* Fecha */}
                        <time
                            dateTime={event.date}
                            className="block text-base font-bold
             text-white uppercase tracking-wide mb-2"
                        >
                            {formatDate(event.date, 'short')}
                        </time>

                        {/* Descripción */}
                        <p className="text-slate-300 leading-relaxed">
                            {event.description}
                        </p>

                    </li>

                ))}

            </ol>

        </section>
    )
}

export default IncidentTimeline