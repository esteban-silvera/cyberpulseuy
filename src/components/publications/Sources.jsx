import {
  BookOpen,
  FileText,
  ExternalLink,
  Globe,
  CalendarDays,
} from 'lucide-react'

function getSourceUrl(url) {
  try {
    const parsedUrl = new URL(url)

    if (!['https:', 'http:'].includes(parsedUrl.protocol)) {
      return null
    }

    return parsedUrl
  } catch {
    return null
  }
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    'es-UY',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )
}

function Sources({ sources = [] }) {
  const validSources = (sources ?? [])
    .map(source => ({
      ...source,
      parsedUrl: getSourceUrl(source.url),
    }))
    .filter(source => source.parsedUrl)

  if (!validSources.length) return null

  return (
    <section className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen
          size={24}
          className="theme-text"
          aria-hidden="true"
        />

        <h2 className="text-2xl font-bold text-white">
          Fuentes consultadas
        </h2>
      </div>

      <ul className="space-y-4">
        {validSources.map(source => (
          <li key={source.url}>
            <a
              href={source.parsedUrl.href}
              target="_blank"
              rel="noopener noreferrer"
              className="source-card group flex items-center
                         gap-4 rounded-2xl border border-slate-700
                         bg-slate-900/80 p-5 sm:p-6"
            >
              <div
                className="flex items-center justify-center
                           w-12 h-12 rounded-xl shrink-0
                           theme-text"
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--theme-color) 10%, transparent)',
                }}
              >
                <FileText size={24} aria-hidden="true" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-base font-bold text-white
                               mb-2 break-words">
                  {source.name}
                </h3>

                <div className="flex flex-col sm:flex-row
                                sm:items-center gap-2 sm:gap-5
                                text-sm text-slate-400">
                  <span className="flex items-center gap-2">
                    <Globe
                      size={15}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    <span className="break-all">
                      {source.parsedUrl.hostname.replace(/^www\./, '')}
                    </span>
                  </span>

                  {source.date && (
                    <time
                      dateTime={source.date}
                      className="flex items-center gap-2"
                    >
                      <CalendarDays
                        size={15}
                        className="shrink-0"
                        aria-hidden="true"
                      />

                      {formatDate(source.date)}
                    </time>
                  )}
                </div>
              </div>

              <ExternalLink
                size={20}
                className="source-external-icon shrink-0
                           text-slate-400"
                aria-hidden="true"
              />

              <span className="sr-only">
                Se abre en una pestaña nueva
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Sources