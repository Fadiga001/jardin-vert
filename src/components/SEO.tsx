import { Helmet } from 'react-helmet-async'
import { COMPANY_NAME, SITE_URL } from '../lib/constants'

export default function SEO() {
  const title = `${COMPANY_NAME} — Entreprise de jardinage à Abidjan, Côte d'Ivoire`
  const description = `${COMPANY_NAME} : services de jardinage professionnel à Abidjan. Entretien de jardins, aménagement paysager et espaces verts à Cocody, Riviera, Zone 4, Bingerville. Devis gratuit.`

  return (
    <Helmet>
      <html lang="fr" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="jardinier Abidjan, jardinage Côte d'Ivoire, entretien jardin Cocody, aménagement paysager Abidjan, espaces verts Abidjan, jardinier Riviera Abidjan"
      />
      <meta property="og:title" content={`${COMPANY_NAME} — Jardinage professionnel à Abidjan`} />
      <meta
        property="og:description"
        content="Entretien de jardins et aménagement paysager à Abidjan. Devis gratuit sous 24h."
      />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_CI" />
      <meta property="og:url" content={SITE_URL} />
      <link rel="canonical" href={SITE_URL} />
    </Helmet>
  )
}
