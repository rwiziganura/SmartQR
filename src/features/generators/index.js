// One entry per QR type. build(values) returns { text } or { error }.
import { clean, isEmail, isPhone, toUrl, urlWarning } from '../../utils/validate.js'

const wifiEscape = (s) => String(s).replace(/([\\;,:"])/g, '\\$1')
const vEscape = (s) => clean(s).replace(/\\/g, '\\\\').replace(/([;,])/g, '\\$1').replace(/\r?\n/g, '\\n')
const err = (error) => ({ error })
const link = (value, what = 'web address') => {
  const href = toUrl(value)
  return href ? { text: href, warning: urlWarning(href), open: href } : err(`Enter a valid ${what}.`)
}

export const GENERATORS = [
  {
    id: 'url', label: 'Website link', blurb: 'Open any web page with one scan.',
    fields: [{ name: 'url', label: 'Website address', placeholder: 'example.com' }],
    build: (v) => link(v.url),
  },
  {
    id: 'wifi', label: 'WiFi', blurb: 'Let guests join without typing a password.',
    note: 'Your password is turned into a code on this device. It is not sent or saved.',
    fields: [
      { name: 'ssid', label: 'Network name (SSID)' },
      { name: 'security', label: 'Security', options: [['WPA', 'WPA / WPA2 / WPA3'], ['WEP', 'WEP'], ['nopass', 'No password']] },
      { name: 'password', label: 'Password', type: 'password', hide: (v) => v.security === 'nopass' },
      { name: 'hidden', label: 'This is a hidden network', type: 'checkbox' },
    ],
    build: (v) => {
      const security = v.security || 'WPA'
      if (!v.ssid) return err('Enter the network name.')
      if (security !== 'nopass' && !v.password) return err('Enter the password, or choose "No password".')
      const pass = security === 'nopass' ? '' : `P:${wifiEscape(v.password)};`
      return { text: `WIFI:T:${security};S:${wifiEscape(v.ssid)};${pass}${v.hidden ? 'H:true;' : ''};` }
    },
  },
  {
    id: 'whatsapp', label: 'WhatsApp', blurb: 'Start a chat with a ready-made message.',
    note: 'A valid-looking number does not prove it has a WhatsApp account. Test the link.',
    fields: [
      { name: 'code', label: 'Country code', placeholder: '+1', inputMode: 'tel' },
      { name: 'phone', label: 'Phone number (without country code)', placeholder: '555 123 4567', inputMode: 'tel' },
      { name: 'message', label: 'Message (optional)', type: 'textarea' },
    ],
    build: (v) => {
      const code = clean(v.code).replace(/\D/g, '')
      if (!/^\d{1,3}$/.test(code)) return err('Enter the country code, for example +1.')
      const full = code + clean(v.phone).replace(/\D/g, '').replace(/^0+/, '')
      if (!/^[\d\s().-]+$/.test(clean(v.phone)) || clean(v.phone).replace(/\D/g, '').length < 5) return err('Enter a valid phone number.')
      if (full.length > 15) return err('That number is too long.')
      const msg = clean(v.message)
      const text = `https://wa.me/${full}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`
      return { text, open: text }
    },
  },
  {
    id: 'vcard', label: 'Contact card', blurb: 'Share contact details that save to a phone.',
    note: 'Long details make a denser code. Keep only what people need.',
    fields: [
      { name: 'name', label: 'Full name' }, { name: 'org', label: 'Organization' },
      { name: 'title', label: 'Job title' }, { name: 'phone', label: 'Phone', inputMode: 'tel' },
      { name: 'email', label: 'Email', inputMode: 'email' }, { name: 'url', label: 'Website' },
      { name: 'address', label: 'Address' }, { name: 'note', label: 'Note', type: 'textarea' },
    ],
    build: (v) => {
      if (!clean(v.name)) return err('Enter a name.')
      if (clean(v.email) && !isEmail(v.email)) return err('Check the email address.')
      if (clean(v.phone) && !isPhone(v.phone)) return err('Check the phone number.')
      if (clean(v.url) && !toUrl(v.url)) return err('Check the website address.')
      const line = (key, value) => clean(value) && `${key}:${vEscape(value)}`
      return {
        text: [
          'BEGIN:VCARD', 'VERSION:3.0', line('N', v.name) + ';;;;', line('FN', v.name),
          line('ORG', v.org), line('TITLE', v.title),
          clean(v.phone) && `TEL:${clean(v.phone)}`, clean(v.email) && `EMAIL:${clean(v.email)}`,
          toUrl(v.url) && `URL:${toUrl(v.url)}`,
          clean(v.address) && `ADR:;;${vEscape(v.address)};;;;`, line('NOTE', v.note), 'END:VCARD',
        ].filter(Boolean).join('\r\n'),
      }
    },
  },
  {
    id: 'email', label: 'Email', blurb: 'Open a new email that is already filled in.',
    note: 'What happens on scanning depends on the phone and its email apps.',
    fields: [
      { name: 'to', label: 'Recipient email', inputMode: 'email' },
      { name: 'subject', label: 'Subject' }, { name: 'body', label: 'Message', type: 'textarea' },
    ],
    build: (v) => {
      if (!isEmail(v.to)) return err('Enter a valid email address.')
      const query = ['subject', 'body'].filter((k) => clean(v[k]))
        .map((k) => `${k}=${encodeURIComponent(clean(v[k]))}`).join('&')
      const text = `mailto:${clean(v.to)}${query ? `?${query}` : ''}`
      return { text, open: text }
    },
  },
  {
    id: 'social', label: 'Social profile', blurb: 'Send people to your profile.',
    fields: [
      { name: 'network', label: 'Platform', options: ['Instagram', 'Facebook', 'TikTok', 'YouTube', 'LinkedIn', 'X', 'Pinterest', 'Other'].map((n) => [n, n]) },
      { name: 'url', label: 'Profile link', placeholder: 'instagram.com/yourname' },
    ],
    build: (v) => {
      const network = v.network || 'Instagram'
      const result = link(v.url, 'profile link')
      if (result.error || network === 'Other') return result
      const domain = network === 'X' ? 'x.com' : `${network.toLowerCase()}.com`
      const host = new URL(result.text).hostname
      return host === domain || host.endsWith(`.${domain}`) ? result : err(`That is not a ${domain} link.`)
    },
  },
  {
    id: 'location', label: 'Location', blurb: 'Point people to a place on the map.',
    fields: [
      { name: 'coords', label: 'Latitude, longitude', placeholder: '40.7580, -73.9855' },
      { name: 'map', label: 'Or paste a map link' },
    ],
    build: (v) => {
      if (!clean(v.coords)) return clean(v.map) ? link(v.map, 'map link') : err('Enter coordinates or a map link.')
      const m = clean(v.coords).match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/)
      if (!m || Math.abs(m[1]) > 90 || Math.abs(m[2]) > 180) return err('Use the form: latitude, longitude.')
      const text = `https://www.google.com/maps/search/?api=1&query=${m[1]},${m[2]}`
      return { text, open: text }
    },
  },
  {
    id: 'file', label: 'PDF / File', blurb: 'Share a document or image by its link.',
    note: 'File upload is not available yet because no file storage is set up. Put the file on a service such as Google Drive, turn on link sharing, then paste the link.',
    fields: [{ name: 'url', label: 'Public file link', placeholder: 'drive.google.com/...' }],
    build: (v) => link(v.url, 'file link'),
  },
]
