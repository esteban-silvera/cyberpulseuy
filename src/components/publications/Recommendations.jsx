import { ShieldCheck } from 'lucide-react'

function Recommendations({ recommendations = [] }) {
  if (!recommendations?.length) return null

  return (
    <section className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheck
          size={24}
          className="theme-text"
          aria-hidden="true"
        />

        <h2 className="text-2xl font-bold text-white">
          Recomendaciones de seguridad
        </h2>
      </div>

      <div className="rounded-2xl border border-slate-700
                      bg-slate-900/80 px-6">
        <ol className="divide-y divide-slate-700/70">
          {recommendations.map((recommendation, index) => (
            <li
              key={recommendation}
              className="flex items-start gap-4 py-5"
            >
              <span
                aria-hidden="true"
                className="flex items-center justify-center
                           w-9 h-9 rounded-xl shrink-0
                           font-mono text-sm font-bold theme-text"
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--theme-color) 10%, transparent)',
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <p className="text-slate-300 text-sm
                            sm:text-base leading-relaxed pt-1">
                {recommendation}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Recommendations