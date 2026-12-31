import { useState, useEffect } from 'react'
import {
  Share2,
  Link2,
  Check,
  MessageCircle,
  BriefcaseBusiness,
  AtSign,
} from 'lucide-react'

function SharePublication({ title }) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(false)

  const url = window.location.href

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: '#25D366',
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      name: 'LinkedIn',
      icon: BriefcaseBusiness,
      color: '#60A5FA',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: 'X',
      icon: AtSign,
      color: '#F8FAFC',
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
  ]

  useEffect(() => {
    if (!copied && !error) return

    const timer = setTimeout(() => {
      setCopied(false)
      setError(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [copied, error])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url)

      setCopied(true)
      setError(false)
    } catch {
      setCopied(false)
      setError(true)
    }
  }

  async function handleNativeShare() {
    try {
      await navigator.share({
        title,
        text: title,
        url,
      })
    } catch (error) {
      if (error.name !== 'AbortError') {
        await handleCopy()
      }
    }
  }

  return (
    <section className="mt-12 border-t border-slate-700 pt-8">
      <div className="flex items-center gap-3 mb-5">
        <Share2
          size={22}
          className="theme-text"
          aria-hidden="true"
        />

        <h2 className="text-xl font-bold text-white">
          Compartir publicación
        </h2>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="share-button"
          style={{
            '--share-color': copied
              ? '#34D399'
              : 'var(--theme-text-color)',
          }}
        >
          {copied ? (
            <Check size={18} />
          ) : (
            <Link2 size={18} />
          )}

          {copied ? '¡Copiado!' : 'Copiar enlace'}
        </button>

        {socialLinks.map(({ name, icon: Icon, color, href }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="share-button"
            style={{ '--share-color': color }}
            aria-label={`Compartir en ${name} en otra pestaña`}
          >
            <Icon size={18} aria-hidden="true" />
            {name}
          </a>
        ))}

        {typeof navigator.share === 'function' && (
          <button
            type="button"
            onClick={handleNativeShare}
            className="share-button"
            style={{
              '--share-color': 'var(--theme-text-color)',
            }}
          >
            <Share2 size={18} aria-hidden="true" />
            Compartir
          </button>
        )}
      </div>

      <div role="status" aria-live="polite">
        {copied && (
          <span className="sr-only">
            Enlace copiado al portapapeles.
          </span>
        )}

        {error && (
          <div className="mt-4">
            <p className="text-sm text-red-400 mb-2">
              No se pudo copiar automáticamente.
            </p>

            <input
              type="text"
              readOnly
              value={url}
              aria-label="Enlace de la publicación"
              onFocus={event => event.target.select()}
              className="w-full rounded-lg border border-slate-700
                         bg-slate-900 p-3 text-sm text-slate-300"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default SharePublication