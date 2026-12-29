import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Activity, Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Enlaces de navegación
  const navigationLinks = [
    {
      name: 'Inicio',
      path: '/',
    },
    {
      name: 'Estadísticas',
      path: '/estadisticas',
    },
    {
      name: 'Acerca de',
      path: '/acerca-de',
    },
  ]

  return (
    <header className="bg-[#080D17] border-b theme-navbar">

      <nav
        className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between"
        aria-label="Navegación principal"
      >

        {/* Logo */}
        <Link
          to="/"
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

        </Link>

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

          {navigationLinks.map(link => (
            <li key={link.path}>

              <NavLink
                to={link.path}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? 'theme-active border-b-2 pb-2'
                    : 'text-slate-400 hover:text-white transition-colors duration-300 pb-2'
                }
              >
                {link.name}
              </NavLink>

            </li>
          ))}

        </ul>

      </nav>

    </header>
  )
}

export default Navbar