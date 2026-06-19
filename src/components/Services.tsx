import { motion } from 'framer-motion'
import { Scissors, Trees, Building2, SprayCan } from 'lucide-react'
import { scrollToSection } from '../lib/constants'

const services = [
  {
    icon: Scissors,
    title: 'Entretien régulier',
    description:
      'Tonte, taille de haies, désherbage, contrats mensuels',
  },
  {
    icon: Trees,
    title: 'Aménagement paysager',
    description:
      'Création de jardins, espaces verts, décoration florale',
  },
  {
    icon: Building2,
    title: 'Contrats entreprises',
    description:
      'Hôtels, sièges sociaux, résidences fermées, SLA garanti',
  },
  {
    icon: SprayCan,
    title: 'Traitement phytosanitaire',
    description:
      'Désinsectisation, désherbage sélectif, produits homologués',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
}

export default function Services() {
  const goToEntrepriseDevis = () => {
    window.history.replaceState(null, '', '#devis?type=entreprise')
    scrollToSection('devis')
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }

  return (
    <section id="services" className="bg-white px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-xs font-semibold tracking-widest text-vert-500 uppercase">
            Nos services
          </p>
          <h2 className="font-display text-3xl font-bold text-gris-900 md:text-4xl">
            Une expertise complète pour vos espaces verts
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="rounded-xl border border-vert-100 bg-white p-6 transition-all hover:border-vert-500 hover:shadow-md md:p-8"
            >
              <service.icon className="mb-4 h-10 w-10 text-vert-500" strokeWidth={1.5} />
              <h3 className="mb-2 text-xl font-semibold text-gris-900">
                {service.title}
              </h3>
              <p className="text-gris-700">{service.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-vert-50 px-6 py-5 text-center md:flex md:items-center md:justify-between md:text-left">
          <p className="font-medium text-gris-900">
            Vous êtes une entreprise ?
          </p>
          <button
            type="button"
            onClick={goToEntrepriseDevis}
            className="mt-3 min-h-11 rounded-lg bg-vert-500 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-vert-700 md:mt-0"
          >
            Demander un devis entreprise →
          </button>
        </div>
      </div>
    </section>
  )
}
