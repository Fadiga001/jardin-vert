import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

type Category = 'all' | 'particuliers' | 'entreprises' | 'avant-apres'

interface Project {
  id: number
  seed: string
  title: string
  type: string
  category: Exclude<Category, 'all'>
  height: number
}

const projectImages = import.meta.glob<string>('../assets/jardin*.jpeg', {
  eager: true,
  import: 'default',
})

function getProjectImage(seed: string): string {
  return projectImages[`../assets/${seed}.jpeg`] ?? ''
}

const projects: Project[] = [
  { id: 1, seed: 'jardin1', title: 'Villa Cocody', type: 'Aménagement paysager', category: 'particuliers', height: 320 },
  { id: 2, seed: 'jardin2', title: 'Résidence Riviera 3', type: 'Entretien régulier', category: 'entreprises', height: 280 },
  { id: 3, seed: 'jardin3', title: 'Hôtel Plateau', type: 'Contrat entreprise', category: 'entreprises', height: 360 },
  { id: 4, seed: 'jardin4', title: 'Villa Bingerville', type: 'Aménagement terrasse', category: 'particuliers', height: 300 },
  { id: 5, seed: 'jardin5', title: 'Zone 4 Marcory', type: 'Avant / Après', category: 'avant-apres', height: 340 },
  { id: 6, seed: 'jardin6', title: 'Copropriété Yopougon', type: 'Entretien espaces communs', category: 'entreprises', height: 260 },
  { id: 7, seed: 'jardin7', title: 'Villa Angré', type: 'Traitement phytosanitaire', category: 'particuliers', height: 310 },
  { id: 8, seed: 'jardin8', title: 'Deux-Plateaux', type: 'Avant / Après', category: 'avant-apres', height: 350 },
  { id: 9, seed: 'jardin9', title: 'Promoteur Cocody', type: 'Aménagement lotissement', category: 'entreprises', height: 290 },
  { id: 10, seed: 'jardin10', title: 'Villa Riviera', type: 'Entretien premium', category: 'particuliers', height: 330 },
  { id: 11, seed: 'jardin11', title: 'Siège social Marcory', type: 'Espaces verts corporate', category: 'entreprises', height: 270 },
  { id: 12, seed: 'jardin12', title: 'Résidence Bingerville', type: 'Avant / Après', category: 'avant-apres', height: 300 },
  { id: 13, seed: 'jardin13', title: 'Villa Palmeraie', type: 'Aménagement paysager', category: 'particuliers', height: 315 },
  { id: 14, seed: 'jardin14', title: 'Immeuble Plateau', type: 'Entretien espaces communs', category: 'entreprises', height: 285 },
  { id: 15, seed: 'jardin15', title: 'Résidence Cocody', type: 'Entretien régulier', category: 'particuliers', height: 305 },
  { id: 16, seed: 'jardin16', title: 'Complexe Riviera', type: 'Avant / Après', category: 'avant-apres', height: 335 },
  { id: 17, seed: 'jardin17', title: 'Entreprise Yopougon', type: 'Espaces verts corporate', category: 'entreprises', height: 275 },
  { id: 18, seed: 'jardin18', title: 'Villa Marcory', type: 'Aménagement terrasse', category: 'particuliers', height: 325 },
]

const filters: { key: Category; label: string }[] = [
  { key: 'all', label: 'Tout' },
  { key: 'particuliers', label: 'Particuliers' },
  { key: 'entreprises', label: 'Entreprises' },
  { key: 'avant-apres', label: 'Avant/Après' },
]

const INITIAL_COUNT = 9

export default function Realisations() {
  const [filter, setFilter] = useState<Category>('all')
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  )

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT)

  return (
    <section id="realisations" className="bg-gris-50 px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold tracking-widest text-vert-500 uppercase">
            Portfolio
          </p>
          <h2 className="font-display text-3xl font-bold text-gris-900 md:text-4xl">
            Nos réalisations à Abidjan
          </h2>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFilter(f.key)
                setShowAll(false)
              }}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === f.key
                  ? 'bg-vert-500 text-white'
                  : 'bg-white text-gris-700 hover:bg-vert-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((project, i) => (
            <motion.figure
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl"
              style={{ height: project.height }}
            >
              <img
                src={getProjectImage(project.seed)}
                alt={`${project.title} — ${project.type}`}
                width={800}
                height={600}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-vert-700/80 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100">
                <p className="font-display text-xl font-bold text-white">
                  {project.title}
                </p>
                <p className="mt-1 text-sm text-vert-100">{project.type}</p>
              </div>
            </motion.figure>
          ))}
        </div>

        {filtered.length > INITIAL_COUNT && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="min-h-11 rounded-lg border-2 border-vert-500 px-8 py-3 font-semibold text-vert-700 transition-colors hover:bg-vert-500 hover:text-white"
            >
              {showAll ? 'Voir moins' : 'Voir tous nos projets'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
