/**
 * Editable Brand Links & Navigation Config for Tectonic Studio
 * Update product URLs here or via Vite environment variables.
 */
export const DEPLOYED_PRODUCT_URL =
  import.meta.env.VITE_TECTONIC_APP_URL ?? 'https://tectonic-958000091093.us-central1.run.app'

export const API_DOCS_URL =
  import.meta.env.VITE_TECTONIC_DOCS_URL ?? `${DEPLOYED_PRODUCT_URL}/v1/docs`

export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT ?? ''
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL ?? ''

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: import.meta.env.VITE_SOCIAL_GITHUB ?? '' },
  { label: 'LinkedIn', href: import.meta.env.VITE_SOCIAL_LINKEDIN ?? '' },
  { label: 'X', href: import.meta.env.VITE_SOCIAL_X ?? '' },
].filter((item) => Boolean(item.href))

export const NAV_LINKS = [
  { label: 'Architecture', href: '#tour' },
  { label: 'Pipeline', href: '#inside-tectonic' },
  { label: 'Governance', href: '#features-benefits' },
  { label: 'Connectors', href: '#connectors' },
] as const
