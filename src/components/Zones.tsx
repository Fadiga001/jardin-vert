import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { ZONES } from '../lib/constants'

export default function Zones() {
  return (
    <section id="zones" className="bg-vert-50 px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-2 text-xs font-semibold tracking-widest text-vert-500 uppercase">
          Zones d&apos;intervention
        </p>
        <h2 className="font-display mb-8 text-3xl font-bold text-gris-900 md:text-4xl">
          Nous intervenons dans tout Abidjan
        </h2>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {ZONES.map((zone, i) => (
            <motion.span
              key={zone}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-vert-100 bg-white px-4 py-2 text-sm font-medium text-gris-700 shadow-sm transition-colors hover:border-vert-500 hover:text-vert-700"
            >
              <MapPin className="h-3.5 w-3.5 text-vert-500" />
              {zone}
            </motion.span>
          ))}
        </div>

        <p className="mx-auto max-w-3xl text-base leading-relaxed text-gris-700">
          Que vous soyez à Cocody, Riviera, Zone 4 ou Bingerville, notre équipe
          de jardiniers professionnels se déplace chez vous. Nous couvrons
          l&apos;ensemble des communes d&apos;Abidjan et pouvons intervenir dans
          toute la Côte d&apos;Ivoire sur devis.
        </p>
      </div>
    </section>
  )
}
