export const COMPANY_NAME = 'Azeto Multi-Services'

export const WHATSAPP_NUMBER =
  import.meta.env.VITE_WHATSAPP_NUMBER || '2250707640404'

export const WHATSAPP_DISPLAY = '+225 07 07 64 04 04'

export const EMAIL = 'contact@jardinvert-ci.com'

export const GMB_URL = 'https://g.page/r/jardinvert-ci/review'

export const SITE_URL = 'https://jardinvert-ci.com'

export const ZONES = [
  'Cocody',
  'Riviera',
  'Plateau',
  'Zone 4 Marcory',
  'Bingerville',
  'Yopougon',
  'Angré',
  'Deux-Plateaux',
  'Abidjan intérieur',
] as const

export const QUARTIERS_FORM = [
  'Cocody',
  'Riviera',
  'Plateau',
  'Zone 4 Marcory',
  'Bingerville',
  'Yopougon',
  'Angré',
  'Deux-Plateaux',
  'Autre commune Abidjan',
] as const

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
