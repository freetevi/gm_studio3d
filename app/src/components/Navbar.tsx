import { useEffect, useState } from 'react'
import { Boxes } from 'lucide-react'
import { NAV_LINKS } from '../site'

type Props = {
  open: boolean
  onToggle: () => void
  onClose: () => void
}

export default function Navbar({ open, onToggle, onClose }: Props) {
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 100)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // trava o scroll do body enquanto o menu esta aberto
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  // ESC fecha o menu
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const enter = 'transition-all duration-700 ease-entrance'
  const state = mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      {/* leve escurecimento no topo para o logo nunca sumir na foto */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent transition-opacity duration-500 ${
          scrolled ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <div className="relative max-w-bar mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* logo */}
        <a
          href="#"
          className={`font-display text-lime text-xl md:text-2xl font-extrabold tracking-tight z-50 ${enter} ${state}`}
          style={{ transitionDelay: mounted ? '0ms' : '0ms' }}
        >
          GM Figures
        </a>

        {/* botao pill (desktop) */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className={`hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-lime/40 bg-lime/10 text-lime-soft text-sm font-semibold hover:bg-lime/20 ${enter} ${state}`}
          style={{ transitionDelay: mounted ? '200ms' : '0ms' }}
        >
          {open ? 'Fechar' : 'Navegar'}
        </button>

        {/* icone (desktop) */}
        <Boxes
          aria-hidden="true"
          className={`hidden md:block w-7 h-7 text-lime/90 ${enter} ${state}`}
          style={{ transitionDelay: mounted ? '400ms' : '0ms' }}
        />

        {/* hamburguer (mobile) */}
        <button
          type="button"
          onClick={onToggle}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className={`md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-50 ${enter} ${state}`}
          style={{ transitionDelay: mounted ? '200ms' : '0ms' }}
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-transform duration-500 ease-overlay ${
              open ? 'rotate-45 translate-y-[4px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-transform duration-500 ease-overlay ${
              open ? '-rotate-45 -translate-y-[4px]' : ''
            }`}
          />
        </button>
      </div>
    </header>
  )
}

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={`fixed inset-0 z-40 bg-ink flex flex-col items-center justify-center transition-all duration-700 ease-overlay ${
        open ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      <nav className="flex flex-col items-center gap-8">
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            className={`font-display font-extrabold tracking-tight text-white text-4xl md:text-6xl hover:text-lime transition-all duration-600 ease-overlay ${
              open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: open ? `${150 + i * 80}ms` : '0ms' }}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
