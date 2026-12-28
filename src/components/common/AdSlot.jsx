import { useEffect } from 'react'
import { ADS, hasAdConsent } from '../../config/ads.js'

// Use only at the end of editorial articles. Renders nothing while ads are off.
export default function AdSlot() {
  const active = ADS.enabled && ADS.client && ADS.slot && hasAdConsent()
  useEffect(() => {
    if (!active) return
    const src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADS.client)}`
    if (!document.querySelector(`script[src="${src}"]`))
      document.head.appendChild(Object.assign(document.createElement('script'), { async: true, src, crossOrigin: 'anonymous' }))
    ;(window.adsbygoogle = window.adsbygoogle || []).push({})
  }, [active])
  if (!active) return null
  return (
    <aside aria-label="Advertisement" className="mt-16 min-h-72 border-t pt-4">
      <p className="text-xs text-slate-500">Advertisement</p>
      <ins className="adsbygoogle block" data-ad-client={ADS.client} data-ad-slot={ADS.slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  )
}
