// Advertising is OFF unless every value below is set after AdSense approval.
export const ADS = {
  enabled: import.meta.env.VITE_ADSENSE_ENABLED === 'true',
  client: import.meta.env.VITE_ADSENSE_CLIENT || '',
  slot: import.meta.env.VITE_ADSENSE_ARTICLE_SLOT || '',
}
// Replace with the answer from a Google-certified consent platform. Until then nothing loads.
export const hasAdConsent = () => false
