/**
 * Canonical default theme palette mirror for Canvas/OG Image/Edge generators
 * where CSS custom properties cannot be evaluated at runtime.
 * Primary runtime theming for all Tailwind pages lives in `src/app/globals.css`.
 */
export const AOT_THEME_DEFAULTS = {
  cockpitNavy: '#0A192F',
  cockpitDeep: '#0F172A',
  cockpitObsidian: '#020617',
  ctaGold: '#F59E0B',
  skyCyan: '#0EA5E9',
  skyLight: '#38BDF8',
  emerald: '#10B981',
  lightSurface: '#FFFFFF',
  softSurface: '#F8FAFC',
  mutedText: '#CBD5E1',
} as const
