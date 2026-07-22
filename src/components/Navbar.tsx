import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import logo from '../assets/logo.jpeg'
import { COMPANY_NAME, WHATSAPP_DISPLAY, scrollToSection } from '../lib/constants'

const links = [
  { label: 'Accueil', id: 'accueil' },
  { label: 'Services', id: 'services' },
  { label: 'Réalisations', id: 'realisations' },
  { label: 'Zones', id: 'zones' },
  { label: 'Contact', id: 'devis' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleNav = (id: string) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-vert-100/50 bg-white/90 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <button
          type="button"
          onClick={() => handleNav('accueil')}
          className="flex items-center gap-2.5"
        >
          <img
            src={logo}
            alt={COMPANY_NAME}
            className="h-10 w-10 rounded-full object-cover md:h-11 md:w-11"
          />
          <span className="font-display text-lg font-bold text-vert-700 md:text-xl">
            {COMPANY_NAME}
          </span>
        </button>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => handleNav(link.id)}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-gris-700 hover:text-vert-500'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={() => handleNav('devis')}
            className="rounded-lg bg-vert-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-vert-700"
          >
            Devis gratuit
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href={`tel:${WHATSAPP_DISPLAY.replace(/\s/g, '')}`}
            className={`flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold ${
              scrolled
                ? 'bg-vert-50 text-vert-700'
                : 'bg-white/15 text-white backdrop-blur-sm'
            }`}
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span className="max-w-[90px] truncate">{WHATSAPP_DISPLAY}</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg ${
              scrolled ? 'text-gris-900' : 'text-white'
            }`}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-vert-100 bg-white md:hidden"
          >
            <ul className="flex flex-col px-4 py-4">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="block w-full py-3 text-left text-base font-medium text-gris-700 hover:text-vert-500"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => handleNav('devis')}
                  className="w-full rounded-lg bg-vert-500 py-3 text-center font-semibold text-white hover:bg-vert-700"
                >
                  Devis gratuit
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
