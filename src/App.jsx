import { useState } from 'react'

import Navbar from './components/Navbar'
import NetworkBackground from './components/NetworkBackground'

import Home from './pages/Home'

import { categories } from './data/categories'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Obtener la categoría activa
  const activeCategory = categories.find(
    category => category.id === selectedCategory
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

        <Home
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          themeColor={themeColor}
        />

      </div>
    </div>
  )
}

export default App