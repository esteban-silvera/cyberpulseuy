import { Search } from 'lucide-react'
import { useEffect, useRef } from 'react'

function SearchBar() {
  const inputRef = useRef(null)

  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target

      if (target instanceof HTMLElement && (
        target.matches('input, textarea, select') ||
        target.isContentEditable
      )) {
        return
      }

      if (
        event.key === '/' &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey
      ) {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <div
        className="flex items-center gap-4 px-5 py-4
                   bg-slate-900/70 backdrop-blur-md
                   border border-slate-500 rounded-2xl
                   transition-all duration-300
                   focus-within:border-cyan-400
                   focus-within:shadow-[0_0_20px_#22d3ee30]"
      >
        <Search
          size={26}
          className="text-slate-400 shrink-0"
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          type="search"
          placeholder="Buscar en CyberPulseUY"
          aria-label="Buscar en CyberPulseUY"
          className="w-full min-w-0 bg-transparent
                     text-white text-base md:text-xl
                     placeholder:text-slate-400 outline-none"
        />

        <kbd
          className="hidden md:block bg-slate-800
                     text-slate-300 border border-slate-600
                     rounded-md px-3 py-1 text-sm"
        >
          /
        </kbd>
      </div>
    </div>
  )
}

export default SearchBar