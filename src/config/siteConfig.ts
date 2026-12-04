/**
 * Central site configuration.
 *
 * The WhatsApp number is defined here exactly once and used by every CTA.
 * Set `siteUrl` to the production URL (without a trailing slash) to enable
 * the canonical link and Open Graph URL. Leave it empty until a domain exists.
 */
export const siteConfig = {
  whatsappNumber: '201044905551',
  siteUrl: 'https://riyadh-courses.vercel.app',
  facebookUrl: 'https://www.facebook.com/share/1EMPsXrHDL/?mibextid=wwXIfr',
  instagramUrl: 'https://www.instagram.com/young_scientists1',
} as const

export const WHATSAPP_NUMBER = siteConfig.whatsappNumber

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function getCourseMessage(template: string, courseName: string): string {
  return template.replace('{course}', courseName)
}

export const WHATSAPP_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const
