import { Link, useParams } from 'react-router'
import { ArrowLeft, CalendarDays } from 'lucide-react'
import { useRef } from 'react'
import SeverityBadge from '../components/publications/SeverityBadge'
import IncidentOverview from '../components/publications/IncidentOverview'
import publications from '../data/publications.json'
import { categories } from '../data/categories'
import IncidentTimeline from '../components/publications/IncidentTimeline'
import NotFound from './NotFound'
import ImpactAnalysis from '../components/publications/ImpactAnalysis'
import IncidentFacts from '../components/publications/IncidentFacts'
import Recommendations from '../components/publications/Recommendations'
import Sources from '../components/publications/Sources'
import SharePublication from '../components/publications/SharePublication'





function PublicationDetail() {
    const { id } = useParams()
    const severityRef = useRef(null)

    function scrollToSeverity() {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        severityRef.current?.focus({ preventScroll: true })

        severityRef.current?.scrollIntoView({
            behavior: reducedMotion ? 'instant' : 'smooth',
            block: 'start',
        })
    }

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

            {/* Categoría, identificador y gravedad */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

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

                {publication.category === 'incidents' && (
                    <SeverityBadge
                        level={publication.severity?.level}
                        onClick={scrollToSeverity}
                    />
                )}

            </div>

            {/* Título */}
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
                {publication.title}
            </h1>

            {/* Resumen */}
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                {publication.summary}
            </p>
            {/* Fecha del último comunicado analizado */}
            {publication.category === 'incidents' && (
                <div className="flex items-center gap-3 mt-5 text-slate-400">

                    <CalendarDays
                        size={20}
                        className="theme-text shrink-0"
                        aria-hidden="true"
                    />

                    <span className="text-sm md:text-base">
                        Último comunicado analizado ·{' '}

                        <time dateTime={publication.date}>
                            {new Date(
                                `${publication.date}T00:00:00`
                            ).toLocaleDateString('es-UY', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </time>

                    </span>

                </div>
            )}
            {/* Información general del incidente */}
            {publication.category === 'incidents' && (
                <IncidentOverview publication={publication} />
            )}
            {/* Cronología del incidente */}
            {publication.category === 'incidents' && (
                <IncidentTimeline timeline={publication.timeline} />
            )}
            {publication.category === 'incidents' && (
                <ImpactAnalysis impact={publication.impact} />
            )}
            {publication.category === 'incidents' && (
                <IncidentFacts
                    confirmedFacts={publication.confirmedFacts}
                    unconfirmedInformation={publication.unconfirmedInformation}
                />
            )}
            <Recommendations
                recommendations={publication.recommendations}
            />
            <Sources sources={publication.sources} />


            {/* Evaluación de gravedad */}
            {publication.category === 'incidents' && (
                <section
                    ref={severityRef}
                    tabIndex={-1}
                    className="mt-12 scroll-mt-8 rounded-2xl border
               border-slate-700 bg-slate-900/80 p-6"
                >
                    <h2 className="text-2xl font-bold text-white mb-5">
                        Evaluación de gravedad
                    </h2>

                    <h3 className="text-lg font-semibold text-slate-200 mb-3">
                        Justificación del analista
                    </h3>

                    <p className="text-slate-300 leading-relaxed">
                        {publication.severity?.justification ??
                            'Evaluación pendiente.'}
                    </p>

                    {publication.severity?.assessedBy && (
                        <p className="text-sm text-slate-400 mt-5 pt-4
                    border-t border-slate-700">
                            Evaluación de {publication.severity.assessedBy}
                        </p>
                    )}

                </section>
            )}
            <SharePublication title={publication.title} />

        </main>
    )
}

export default PublicationDetail