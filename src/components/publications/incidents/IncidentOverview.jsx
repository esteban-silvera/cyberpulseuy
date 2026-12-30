import {
  Building2,
  MapPin,
  RadioTower,
  Layers,
} from 'lucide-react'

function IncidentOverview({ publication }) {

  const incidentInfo = [
    {
      id: 'organization',
      label: 'Organización',
      value: publication.organization,
      icon: Building2,
    },
    {
      id: 'country',
      label: 'País',
      value: publication.country,
      icon: MapPin,
    },
    {
      id: 'sector',
      label: 'Sector',
      value: publication.sector,
      icon: RadioTower,
    },
    {
      id: 'incidentType',
      label: 'Tipo',
      value: publication.incidentType,
      icon: Layers,
    },
  ]

  return (
    <section
      className="mt-10 rounded-2xl border border-slate-700
                 bg-slate-900/70 backdrop-blur-md p-6"
    >

      <h2 className="text-2xl font-bold text-white mb-6">
        Información general
      </h2>

      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {incidentInfo.map(item => {

          const Icon = item.icon

          return (
            <div
              key={item.id}
              className="min-w-0 lg:border-l lg:border-slate-700
                         lg:pl-5 first:border-l-0 first:pl-0"
            >

              <dt className="flex items-center gap-2 mb-2">

                <Icon
                  size={22}
                  className="theme-text shrink-0"
                  aria-hidden="true"
                />

                <span className="text-sm text-slate-400">
                  {item.label}
                </span>

              </dt>

              <dd className="text-base font-semibold text-white wrap-anywhere">
                {item.value ?? 'Sin información'}
              </dd>

            </div>
          )
        })}

      </dl>

    </section>
  )
}

export default IncidentOverview