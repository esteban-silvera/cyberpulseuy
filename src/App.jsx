import { useState } from 'react'

import Navbar from './components/Navbar'
import NetworkBackground from './components/NetworkBackground'
import NotFound from './pages/NotFound'
import Home from './pages/Home'
import PublicationDetail from './pages/PublicationDetail'
import { categories } from './data/categories'
import publications from './data/publications.json'
import {
  Routes,
  Route,
  useLocation,
  useMatch,
} from 'react-router'

import Statistics from './pages/Statistics'
import About from './pages/About'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const location = useLocation()
  // Detectar si estamos viendo una publicación
  const publicationMatch = useMatch('/publicacion/:id')

  // Buscar la publicación activa
  const currentPublication = publications.find(
    item => item.id === publicationMatch?.params.id
  )
  // Determinar el tema según la página actual
  let activeCategoryId = selectedCategory

  if (location.pathname === '/estadisticas') {
    activeCategoryId = 'analysis'
  }

  if (location.pathname === '/acerca-de') {
    activeCategoryId = 'all'
  }
  if (publicationMatch) {
    activeCategoryId = currentPublication?.category ?? 'all'
  }

  const activeCategory = categories.find(
    category => category.id === activeCategoryId
  )

  // Obtener los colores del tema
  const themeColor = activeCategory?.color ?? '#22D3EE'
  const themeTextColor = activeCategory?.textColor ?? themeColor

  return (
    <div
      className="relative min-h-screen bg-[#080D17]"
      style={{
        '--theme-color': themeColor,
        '--theme-text-color': themeTextColor,
      }}
    >

      {/* Fondo animado */}
      <NetworkBackground themeColor={themeColor} />

      {/* Contenido principal */}
      <div className="relative z-10">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={
              <Home
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                themeColor={themeColor}
              />
            }
          />

          <Route
            path="/estadisticas"
            element={<Statistics />}
          />

          <Route
            path="/acerca-de"
            element={<About />}
          />
          <Route
            path="/publicacion/:id"
            element={<PublicationDetail />}
          />
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>

      </div>
    </div>
  )
}

export default App