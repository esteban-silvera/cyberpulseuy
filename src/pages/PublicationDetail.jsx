import { useRef } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'

// Componentes compartidos
import PublicationHeader from '../components/publications/PublicationHeader'
import Recommendations from '../components/publications/Recommendations'
import Sources from '../components/publications/Sources'
import SharePublication from '../components/publications/SharePublication'

// Componentes de incidentes
import IncidentDetails from '../components/publications/incidents/IncidentDetails'
import SeverityAssessment from '../components/publications/incidents/SeverityAssessment'

// Datos
import publications from '../data/publications.json'
import { categories } from '../data/categories'

// Páginas
import NotFound from './NotFound'

function PublicationDetail() {
    const { id } = useParams()
    const severityRef = useRef(null)

    // Desplazamiento hacia la evaluación de gravedad
    function scrollToSeverity() {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        severityRef.current?.focus({
            preventScroll: true,
        })

        severityRef.current?.scrollIntoView({
            behavior: reducedMotion ? 'instant' : 'smooth',
            block: 'start',
        })
    }

    // Buscar publicación
    const publication = publications.find(
        item => item.id === id
    )

    if (!publication) {
        return <NotFound />
    }

    // Buscar categoría
    const category = categories.find(
        item => item.id === publication.category
    )

    if (!category) {
        return <NotFound />
    }

    const isIncident = publication.category === 'incidents'

    return (
        <main className="max-w-5xl mx-auto px-6 py-16">

            {/* Volver al inicio */}
            <Link
                to="/"
                className="inline-flex items-center gap-2
                   text-slate-400 hover:text-white
                   transition-colors mb-10"
            >
                <ArrowLeft size={20} aria-hidden="true" />
                Volver al observatorio
            </Link>

            {/* Encabezado */}
            <PublicationHeader
                publication={publication}
                category={category}
                onSeverityClick={scrollToSeverity}
            />

            {/* Contenido específico de incidentes */}
            {isIncident && (
                <IncidentDetails publication={publication} />
            )}

            {/* Recomendaciones */}
            <Recommendations
                recommendations={publication.recommendations}
            />

            {/* Fuentes consultadas */}
            <Sources sources={publication.sources} />

            {/* Evaluación de gravedad */}
            {isIncident && (
                <SeverityAssessment
                    severity={publication.severity}
                    severityRef={severityRef}
                />
            )}

            {/* Compartir publicación */}
            <SharePublication title={publication.title} />

        </main>
    )
}

export default PublicationDetail