import { motion } from 'framer-motion'
import TropicalPattern from './TropicalPattern'
import { scrollToSection } from '../lib/constants'

const stats = [
  { value: '10+', label: "ans d'expérience" },
  { value: '200+', label: 'jardins réalisés' },
  { value: '24h', label: 'Réponse sous 24h' },
]

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const } },
}

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-vert-900 px-4 pt-28 pb-16 md:px-6 md:pt-36 md:pb-24"
    >
      <TropicalPattern />

      <motion.div
        className="relative mx-auto max-w-6xl"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={fadeUp}
          className="mb-4 text-xs font-semibold tracking-widest text-vert-100 uppercase"
        >
          Abidjan · Côte d&apos;Ivoire
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="font-display mb-6 max-w-3xl text-4xl leading-tight font-bold text-white md:text-[56px]"
        >
          Vos espaces verts,
          <br />
          <span className="italic">soignés avec passion</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mb-8 max-w-2xl text-lg text-vert-100"
        >
          Aménagement paysager, entretien de jardins et espaces verts pour
          particuliers et entreprises à Abidjan.
        </motion.p>

        <motion.div variants={fadeUp} className="mb-12 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('devis')}
            className="min-h-11 rounded-lg bg-white px-6 py-3 font-semibold text-vert-700 transition-colors hover:bg-vert-50"
          >
            Demander un devis gratuit
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('realisations')}
            className="min-h-11 rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Voir nos réalisations
          </button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="grid grid-cols-1 gap-6 border-t border-white/20 pt-8 sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-3xl font-bold text-white md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-vert-100">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
