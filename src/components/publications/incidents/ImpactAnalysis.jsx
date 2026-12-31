import {
  LockKeyhole,
  ShieldCheck,
  Activity,
  ChartNoAxesCombined,
} from 'lucide-react'

import { impactStatuses } from '../../../data/impactStatuses'

const dimensions = [
  {
    key: 'confidentiality',
    title: 'Confidencialidad',
    icon: LockKeyhole,
  },
  {
    key: 'integrity',
    title: 'Integridad',
    icon: ShieldCheck,
  },
  {
    key: 'availability',
    title: 'Disponibilidad',
    icon: Activity,
  },
]

function ImpactAnalysis({ impact }) {
  if (!impact) return null

  const availableDimensions = dimensions.filter(
    dimension => impact[dimension.key]
  )

  if (!availableDimensions.length) return null

  return (
    <section className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <ChartNoAxesCombined
          size={24}
          className="theme-text"
          aria-hidden="true"
        />

        <h2 className="text-2xl font-bold text-white">
          Análisis de impacto
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {availableDimensions.map(({ key, title, icon: Icon }) => {
          const dimension = impact[key]

          const status =
            impactStatuses[dimension.status] ??
            impactStatuses.unknown

          return (
            <article
              key={key}
              className="rounded-2xl border border-slate-700
                         bg-slate-900/80 p-6"
            >
              <div
                className="flex items-center justify-center
                           w-12 h-12 rounded-xl mb-5"
                style={{
                  color: status.color,
                  backgroundColor: `${status.color}15`,
                }}
              >
                <Icon size={24} aria-hidden="true" />
              </div>

              <h3 className="text-lg font-bold text-white mb-3">
                {title}
              </h3>

              <div
                className="flex items-center gap-2 mb-3
                           text-sm font-semibold"
                style={{ color: status.color }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: status.color }}
                />

                {status.label}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {dimension.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ImpactAnalysis