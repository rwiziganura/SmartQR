// Checks that each generator accepts good input and rejects bad input.
import assert from 'node:assert'
import { GENERATORS } from './src/features/generators/index.js'

const good = {
  url: { url: 'example.com' },
  wifi: { ssid: 'Cafe;Guest', password: 'pa:ss,word', hidden: true },
  whatsapp: { code: '+1', phone: '555 123 4567', message: 'Hi there' },
  vcard: { name: 'Zoë Doe', phone: '+1 555 123 4567', email: 'z@example.com', address: '1 Main St' },
  email: { to: 'hello@example.com', subject: 'Hello', body: 'A question' },
  social: { network: 'TikTok', url: 'tiktok.com/@yourname' },
  location: { coords: '40.7580, -73.9855' },
  file: { url: 'https://example.com/menu.pdf' },
}
const bad = {
  url: { url: 'javascript:alert(1)' }, wifi: { ssid: 'x' }, whatsapp: { phone: '555' },
  vcard: { name: 'a', email: 'nope' }, email: { to: 'a@b.com?cc=x@y.com' },
  social: { network: 'TikTok', url: 'eviltiktok.com/x' }, location: { coords: '999, 0' }, file: { url: 'not a link' },
}
for (const g of GENERATORS) {
  assert(g.build(good[g.id]).text, `${g.id} rejected good input`)
  assert(g.build(bad[g.id]).error, `${g.id} accepted bad input`)
  console.log('PASS', g.id)
}
