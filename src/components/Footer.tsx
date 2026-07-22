import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'
import logo from '../assets/logo.jpeg'
import { COMPANY_NAME, EMAIL, GMB_URL, WHATSAPP_DISPLAY, scrollToSection } from '../lib/constants'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

const quickLinks = [
  { label: 'Services', id: 'services' },
  { label: 'Réalisations', id: 'realisations' },
  { label: 'Zones', id: 'zones' },
  { label: 'Contact', id: 'devis' },
]

export default function Footer() {
  return (
    <footer className="bg-vert-900 px-4 py-12 text-vert-100 md:px-6 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt={COMPANY_NAME}
              className="h-12 w-12 rounded-full object-cover"
            />
            <p className="font-display text-2xl font-bold text-white">
              {COMPANY_NAME}
            </p>
          </div>
          <p className="mt-2 text-sm italic text-vert-100">
            Vos espaces verts, soignés avec passion
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            Liens rapides
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm text-vert-100 transition-colors hover:text-white"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            Coordonnées
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-vert-500" />
              <a href={`tel:${WHATSAPP_DISPLAY.replace(/\s/g, '')}`} className="hover:text-white">
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-vert-500" />
              <a href={`mailto:${EMAIL}`} className="hover:text-white">
                {EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-vert-500" />
              <span>Cocody, Abidjan, Côte d&apos;Ivoire</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-vert-500" />
              <span>Lun–Sam 7h–18h</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            Suivez-nous
          </h3>
          <div className="mb-4 flex gap-3">
            <a
              href="https://facebook.com/jardinvertci"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-vert-700/50 transition-colors hover:bg-vert-700"
            >
              <FacebookIcon />
            </a>
            <a
              href="https://instagram.com/jardinvertci"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-vert-700/50 transition-colors hover:bg-vert-700"
            >
              <InstagramIcon />
            </a>
          </div>
          <a
            href={GMB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-vert-100 hover:text-white"
          >
            Voir nos avis Google
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-vert-700 pt-6 text-center text-sm text-vert-100/70">
        © 2026 {COMPANY_NAME} — Tous droits réservés
      </div>
    </footer>
  )
}
