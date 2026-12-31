import { Link, useLocation } from 'react-router'
import { ArrowLeft, Terminal } from 'lucide-react'

function NotFound() {
  const location = useLocation()

  return (
    <main className="flex flex-col items-center justify-center px-5 py-24">

      {/* Terminal */}
      <section
        className="w-full max-w-2xl overflow-hidden rounded-xl
                   border border-cyan-500/40 bg-slate-950/90
                   shadow-[0_0_35px_#22d3ee15]"
      >

        {/* Barra superior */}
        <div
          className="flex items-center gap-3 border-b
                     border-slate-700 bg-slate-900 px-5 py-4"
        >

          <div className="flex gap-2" aria-hidden="true">
            <span className="size-3 rounded-full bg-red-500" />
            <span className="size-3 rounded-full bg-yellow-400" />
            <span className="size-3 rounded-full bg-green-500" />
          </div>

          <Terminal
            size={18}
            className="text-slate-400"
            aria-hidden="true"
          />

          <span className="font-mono text-sm text-slate-400">
            CyberPulseUY Terminal
          </span>

        </div>

        {/* Contenido */}
        <div className="p-6 md:p-10 font-mono text-sm md:text-base">

          <p className="text-green-400 break-all">
            visitor@cyberpulseuy:~$
            <span className="text-slate-300">
              {' '}buscar {location.pathname}
            </span>
          </p>

          <h1 className="text-red-400 text-3xl font-bold my-6">
            [ ERROR 404 ]
          </h1>

          <p className="text-white mb-2">
            Recurso no encontrado.
          </p>

          <p className="text-slate-400">
            La ruta solicitada no existe en el sistema.
          </p>

          <p className="text-green-400 mt-8">
            visitor@cyberpulseuy:~$
            <span
              className="inline-block w-2 h-4 bg-green-400
                         ml-2 motion-safe:animate-pulse"
              aria-hidden="true"
            />
          </p>

        </div>

      </section>

      {/* Volver al inicio */}
      <Link
        to="/"
        className="flex items-center gap-2 mt-8
                   border border-cyan-400 text-cyan-400
                   px-6 py-3 rounded-full
                   hover:bg-cyan-400/10 transition-colors"
      >
        <ArrowLeft size={20} />
        Volver al inicio
      </Link>

    </main>
  )
}

export default NotFound