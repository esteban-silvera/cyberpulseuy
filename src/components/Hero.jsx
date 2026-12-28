import SearchBar from './SearchBar'
import PulseLine from './PulseLine'

function Hero({ themeColor }) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-6 py-16 md:py-24"
    >

      {/* Cuadrícula digital */}
      <div className="cyber-grid" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Título principal */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight">

          El pulso de la ciberseguridad

          <span className="relative block w-fit mx-auto mt-2
                 text-[var(--theme-color)]
                 transition-colors duration-500">

            {/* Pulso izquierdo */}
            <span
              className="absolute right-full top-1/2
                         -translate-y-1/2 mr-2 md:mr-8
                         w-[22vw] md:w-[32vw]
                         h-10 md:h-16"
            >
              <PulseLine themeColor={themeColor} />
            </span>

            en Uruguay

            {/* Pulso derecho */}
            <span
              className="absolute left-full top-1/2
                         -translate-y-1/2 ml-2 md:ml-8
                         w-[22vw] md:w-[32vw]
                         h-10 md:h-16"
            >
              <PulseLine reverse={true} themeColor={themeColor} />
            </span>

          </span>

        </h1>

        {/* Buscador */}
        <SearchBar />

      </div>
    </section>
  )
}

export default Hero