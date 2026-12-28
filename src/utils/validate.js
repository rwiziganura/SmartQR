export const clean = (s = '') => String(s).trim()

/** Returns a full http(s) URL, or '' if the input is not a usable web address. */
export function toUrl(value) {
  const v = clean(value)
  if (!v || /\s/.test(v)) return ''
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`)
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : ''
  } catch {
    return ''
  }
}

export function urlWarning(href) {
  if (!href) return ''
  const url = new URL(href)
  if (url.protocol === 'http:') return 'This link uses HTTP. Use HTTPS if the site supports it.'
  if (url.username || url.hostname.startsWith('xn--') || /^\d+(\.\d+){3}$/.test(url.hostname))
    return 'This address looks unusual. Check that it is the one you meant.'
  return ''
}

export const isEmail = (s) => /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(clean(s))
export const isPhone = (s) => /^\+?[\d\s().-]+$/.test(clean(s)) && /^\d{7,15}$/.test(clean(s).replace(/\D/g, ''))
