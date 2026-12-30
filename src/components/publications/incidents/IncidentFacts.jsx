import { CircleCheck, CircleHelp } from 'lucide-react'

function IncidentFacts({
  confirmedFacts = [],
  unconfirmedInformation = [],
}) {
  const sections = [
    {
      id: 'confirmed',
      title: 'Hechos confirmados',
      icon: CircleCheck,
      color: '#34D399',
      items: confirmedFacts,
    },
    {
      id: 'unconfirmed',
      title: 'Información no confirmada',
      icon: CircleHelp,
      color: '#FBBF24',
      items: unconfirmedInformation,
    },
  ].filter(section => section.items?.length > 0)

  if (!sections.length) return null

  return (
    <div
      className={`mt-12 grid grid-cols-1 gap-6 ${
        sections.length === 2 ? 'md:grid-cols-2' : ''
      }`}
    >
      {sections.map(({ id, title, icon: Icon, color, items }) => (
        <section
          key={id}
          className="rounded-2xl border bg-slate-900/80 p-6"
          style={{
            borderColor: `${color}40`,
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              className="flex items-center justify-center
                         w-10 h-10 rounded-xl shrink-0"
              style={{
                backgroundColor: `${color}15`,
                color,
              }}
            >
              <Icon size={22} aria-hidden="true" />
            </div>

            <h2 className="text-lg font-bold text-white">
              {title}
            </h2>
          </div>

          <ul className="space-y-4">
            {items.map(item => (
              <li
                key={item}
                className="flex items-start gap-3"
              >
                <Icon
                  size={18}
                  className="shrink-0 mt-0.5"
                  style={{ color }}
                  aria-hidden="true"
                />

                <span className="text-sm text-slate-300 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default IncidentFacts