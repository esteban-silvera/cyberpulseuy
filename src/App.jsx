import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NetworkBackground from './components/NetworkBackground'

function App() {
  return (
    <div className="relative min-h-screen bg-[#080D17]">

      {/* Fondo de nodos */}
      <NetworkBackground />

      {/* Contenido principal */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
        </main>
      </div>

    </div>
  )
}

export default App