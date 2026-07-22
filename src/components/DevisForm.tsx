import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { Send, MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl, COMPANY_NAME, QUARTIERS_FORM } from '../lib/constants'

const phoneRegex = /^(\+225|225)?[\s.-]?[0-9]{2}[\s.-]?[0-9]{2}[\s.-]?[0-9]{2}[\s.-]?[0-9]{2}[\s.-]?[0-9]{0,2}$/

const schema = z.object({
  nom: z.string().min(2, 'Minimum 2 caractères'),
  telephone: z.string().regex(phoneRegex, 'Format: +225 ou 07 XX XX XX XX'),
  email: z.string().email('Email invalide').optional().or(z.literal('')),
  typeClient: z.enum(['Particulier', 'Entreprise', 'Promoteur'], {
    message: 'Sélectionnez un type de client',
  }),
  prestation: z.enum(
    [
      'Entretien régulier',
      'Aménagement',
      'Traitement',
      'Contrat entreprise',
      'Autre',
    ],
    { message: 'Sélectionnez une prestation' },
  ),
  surface: z
    .union([
      z.enum(['< 200m²', '200–500m²', '500m²–1000m²', '> 1000m²']),
      z.literal(''),
    ])
    .optional(),
  quartier: z.string().min(1, 'Sélectionnez un quartier'),
  dateSouhaitee: z.string().optional(),
  message: z.string().max(500, 'Maximum 500 caractères').optional(),
})

type FormData = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-gris-100 bg-white px-4 py-3 text-gris-900 outline-none transition-colors focus:border-vert-500 focus:ring-2 focus:ring-vert-500/20'

const labelClass = 'mb-1.5 block text-sm font-medium text-gris-700'

function getEntrepriseFromUrl(): FormData['typeClient'] | null {
  const hash = window.location.hash
  const params = new URLSearchParams(hash.split('?')[1] || '')
  if (params.get('type') === 'entreprise') return 'Entreprise'
  const searchParams = new URLSearchParams(window.location.search)
  if (searchParams.get('type') === 'entreprise') return 'Entreprise'
  return null
}

export default function DevisForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      typeClient: 'Particulier',
      surface: '',
      email: '',
      message: '',
    },
  })

  useEffect(() => {
    const preset = getEntrepriseFromUrl()
    if (preset) setValue('typeClient', preset)

    const onHashChange = () => {
      const type = getEntrepriseFromUrl()
      if (type) setValue('typeClient', type)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [setValue])

  const buildWhatsAppMessage = (data: FormData) => {
    const lines = [
      `Bonjour ${COMPANY_NAME},`,
      'Je souhaite un devis avec les informations suivantes :',
      '',
      `Nom : ${data.nom}`,
      `Téléphone : ${data.telephone}`,
      data.email ? `Email : ${data.email}` : null,
      `Type de client : ${data.typeClient}`,
      `Prestation : ${data.prestation}`,
      data.surface ? `Surface : ${data.surface}` : null,
      `Quartier : ${data.quartier}`,
      data.dateSouhaitee ? `Date souhaitée : ${data.dateSouhaitee}` : null,
      data.message ? `Détails : ${data.message}` : null,
    ].filter(Boolean)
    return lines.join('\n')
  }

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: data.nom,
            phone: data.telephone,
            email: data.email || 'Non renseigné',
            client_type: data.typeClient,
            prestation: data.prestation,
            surface: data.surface || 'Non renseigné',
            quartier: data.quartier,
            date: data.dateSouhaitee || 'Non renseigné',
            message: data.message || '—',
          },
          publicKey,
        )
      } catch {
        // EmailJS optional — WhatsApp fallback always available
      }
    }

    window.open(buildWhatsAppUrl(buildWhatsAppMessage(data)), '_blank', 'noopener')
    setSubmitted(true)
    setSubmitting(false)
    reset()
  }

  const today = new Date().toISOString().split('T')[0]

  if (submitted) {
    return (
      <section id="devis" className="bg-gris-50 px-4 py-16 md:px-6 md:py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-lg rounded-2xl border border-vert-100 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-vert-50">
            <Send className="h-8 w-8 text-vert-500" />
          </div>
          <h2 className="font-display mb-3 text-2xl font-bold text-gris-900">
            Merci pour votre demande !
          </h2>
          <p className="mb-6 text-gris-700">
            Nous vous répondons sous 24h. Pour une réponse immédiate, contactez-nous
            sur WhatsApp.
          </p>
          <a
            href={buildWhatsAppUrl(
              `Bonjour ${COMPANY_NAME}, je viens de soumettre une demande de devis sur votre site.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 font-semibold text-white"
          >
            <MessageCircle className="h-5 w-5" />
            Contacter sur WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 block w-full text-sm text-vert-500 hover:underline"
          >
            Envoyer une autre demande
          </button>
        </motion.div>
      </section>
    )
  }

  return (
    <section id="devis" className="bg-gris-50 px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold tracking-widest text-vert-500 uppercase">
            Devis gratuit
          </p>
          <h2 className="font-display text-3xl font-bold text-gris-900 md:text-4xl">
            Demandez votre devis en ligne
          </h2>
          <p className="mt-3 text-gris-700">
            Réponse garantie sous 24h · Sans engagement
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 rounded-2xl border border-vert-100 bg-white p-6 shadow-sm md:p-8"
          noValidate
        >
          <div>
            <label htmlFor="nom" className={labelClass}>
              Nom complet *
            </label>
            <input id="nom" type="text" className={inputClass} {...register('nom')} />
            {errors.nom && (
              <p className="mt-1 text-sm text-red-600">{errors.nom.message}</p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="telephone" className={labelClass}>
                Téléphone / WhatsApp *
              </label>
              <input
                id="telephone"
                type="tel"
                placeholder="+225 07 XX XX XX XX"
                className={inputClass}
                {...register('telephone')}
              />
              {errors.telephone && (
                <p className="mt-1 text-sm text-red-600">{errors.telephone.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input id="email" type="email" className={inputClass} {...register('email')} />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>
          </div>

          <fieldset>
            <legend className={labelClass}>Type de client *</legend>
            <div className="flex flex-wrap gap-4">
              {(['Particulier', 'Entreprise', 'Promoteur'] as const).map((type) => (
                <label key={type} className="flex min-h-11 cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    value={type}
                    className="h-4 w-4 accent-vert-500"
                    {...register('typeClient')}
                  />
                  <span className="text-sm text-gris-700">{type}</span>
                </label>
              ))}
            </div>
            {errors.typeClient && (
              <p className="mt-1 text-sm text-red-600">{errors.typeClient.message}</p>
            )}
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="prestation" className={labelClass}>
                Type de prestation *
              </label>
              <select id="prestation" className={inputClass} {...register('prestation')}>
                <option value="">— Choisir —</option>
                <option value="Entretien régulier">Entretien régulier</option>
                <option value="Aménagement">Aménagement</option>
                <option value="Traitement">Traitement</option>
                <option value="Contrat entreprise">Contrat entreprise</option>
                <option value="Autre">Autre</option>
              </select>
              {errors.prestation && (
                <p className="mt-1 text-sm text-red-600">{errors.prestation.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="surface" className={labelClass}>
                Surface approximative
              </label>
              <select id="surface" className={inputClass} {...register('surface')}>
                <option value="">— Choisir —</option>
                <option value="< 200m²">&lt; 200m²</option>
                <option value="200–500m²">200–500m²</option>
                <option value="500m²–1000m²">500m²–1000m²</option>
                <option value="> 1000m²">&gt; 1000m²</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="quartier" className={labelClass}>
                Quartier / Commune *
              </label>
              <select id="quartier" className={inputClass} {...register('quartier')}>
                <option value="">— Choisir —</option>
                {QUARTIERS_FORM.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
              {errors.quartier && (
                <p className="mt-1 text-sm text-red-600">{errors.quartier.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="dateSouhaitee" className={labelClass}>
                Date souhaitée
              </label>
              <input
                id="dateSouhaitee"
                type="date"
                min={today}
                className={inputClass}
                {...register('dateSouhaitee')}
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Message / Détails
            </label>
            <textarea
              id="message"
              rows={4}
              maxLength={500}
              placeholder="Décrivez votre projet ou vos besoins..."
              className={inputClass}
              {...register('message')}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-vert-500 py-3.5 font-semibold text-white transition-colors hover:bg-vert-700 disabled:opacity-60"
          >
            <Send className="h-5 w-5" />
            {submitting ? 'Envoi en cours...' : 'Envoyer ma demande de devis'}
          </button>
        </form>
      </div>
    </section>
  )
}
