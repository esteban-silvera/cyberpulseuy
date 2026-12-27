import SearchBar from './SearchBar'

function Hero() {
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

          <span className="block text-cyan-400 mt-2">
            en Uruguay
          </span>

        </h1>

        {/* Buscador */}
        <SearchBar />

      </div>
    </section>
  )
}

export default Hero