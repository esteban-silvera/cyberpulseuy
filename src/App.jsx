import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-[#080D17]">

      <Navbar />

      <main
        id="inicio"
        className="flex flex-col items-center justify-center px-4 py-32 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white">
          CyberPulse<span className="text-cyan-400">UY</span>
        </h1>

        <p className="text-slate-400 text-lg mt-4">
          El pulso de la ciberseguridad en Uruguay
        </p>
      </main>

    </div>
  )
}

export default App