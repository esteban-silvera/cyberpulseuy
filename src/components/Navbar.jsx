import { useState } from 'react'
import { Activity, Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-[#080D17] border-b theme-navbar">
      <nav
        className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between"
        aria-label="Navegación principal"
      >

        {/* Logo */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          <Activity
            size={40}
            className="theme-logo transition-all duration-500
             motion-safe:group-hover:scale-110"
            aria-hidden="true"
          />

          <span className="text-2xl font-bold text-white">
            CyberPulse<span className="theme-text">UY</span>
          </span>
        </a>

        {/* Botón hamburguesa */}
        <button
          type="button"
          className="md:hidden p-2 theme-text hover:brightness-125"
          onClick={() => setMenuOpen(open => !open)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Enlaces de navegación */}
        <ul
          id="menu-principal"
          className={`
            ${menuOpen ? 'flex' : 'hidden'}
            w-full flex-col gap-6 mt-6
            md:flex md:w-auto md:flex-row md:items-center md:mt-0
          `}
        >
          <li>
            <a
              href="#inicio"
              onClick={() => setMenuOpen(false)}
              className="theme-active border-b-2 pb-2"
            >
              Inicio
            </a>
          </li>

          <li>
            <span className="text-slate-400">
              Estadísticas
            </span>
          </li>

          <li>
            <span className="text-slate-400">
              Acerca de
            </span>
          </li>
        </ul>

      </nav>
    </header>
  )
}

export default Navbar