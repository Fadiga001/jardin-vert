import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { COMPANY_NAME, GMB_URL } from '../lib/constants'

interface Testimonial {
  name: string
  location: string
  type: string
  quote: string
  initials: string
  color: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Mme Konaté A.',
    location: 'Villa Cocody',
    type: 'Particulier',
    quote:
      "Équipe très professionnelle, mon jardin à Cocody n'a jamais été aussi beau. Contrat mensuel depuis 2 ans, je recommande vivement.",
    initials: 'KA',
    color: 'bg-vert-500',
  },
  {
    name: 'M. Diallo B.',
    location: 'Syndic de copropriété, Riviera 3',
    type: 'Entreprise',
    quote:
      `Nous avons confié l'entretien des espaces verts de notre résidence à ${COMPANY_NAME}. Résultat impeccable, réactivité au top.`,
    initials: 'DB',
    color: 'bg-terre-400',
  },
  {
    name: 'M. Ouattara K.',
    location: 'Zone 4 Marcory',
    type: 'Particulier',
    quote:
      'Aménagement complet de notre terrasse en moins de 2 semaines. Devis respecté, travail soigné.',
    initials: 'OK',
    color: 'bg-vert-700',
  },
]

function Stars() {
  return (
    <div className="mb-3 flex gap-0.5" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-terre-400 text-terre-400" />
      ))}
    </div>
  )
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-vert-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${t.color}`}
        >
          {t.initials}
        </div>
        <div>
          <p className="font-semibold text-gris-900">{t.name}</p>
          <p className="text-sm text-gris-400">{t.location}</p>
          <p className="text-xs text-vert-500">{t.type}</p>
        </div>
      </div>
      <Stars />
      <blockquote className="flex-1 text-gris-700 italic">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
    </article>
  )
}

export default function Temoignages() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  return (
    <section className="bg-white px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <p className="mb-2 text-xs font-semibold tracking-widest text-vert-500 uppercase">
              Témoignages
            </p>
            <h2 className="font-display text-3xl font-bold text-gris-900 md:text-4xl">
              Ce que disent nos clients
            </h2>
          </div>
          <a
            href={GMB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-vert-500 px-4 py-2 text-sm font-semibold text-vert-700 transition-colors hover:bg-vert-50"
          >
            Laisser un avis Google
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>

        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
              >
                <TestimonialCard t={testimonials[current]} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-vert-100 bg-white text-gris-700"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? 'w-6 bg-vert-500' : 'w-2 bg-gris-100'
                  }`}
                  aria-label={`Témoignage ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-vert-100 bg-white text-gris-700"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
