import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NetworkBackground from './components/NetworkBackground'
import CategoryFilter from './components/CategoryFilter'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  return (
    <div className="relative min-h-screen bg-[#080D17]">

      {/* Fondo de nodos */}
      <NetworkBackground />

      {/* Contenido principal */}
      <div className="relative z-10">

        <Navbar />

        <main>

          <Hero />

          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

        </main>

      </div>
    </div>
  )
}

export default App