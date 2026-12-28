import jsQR from 'jsqr'
import QRCodeStyling from 'qr-code-styling'
import { qrOptions } from '../components/qr/style.js'

export const makeQrBlob = (text, style) => new QRCodeStyling(qrOptions(text, style)).getRawData('png')

export const blobToDataUrl = (blob) => new Promise((done, fail) => {
  const r = new FileReader()
  r.onload = () => done(r.result)
  r.onerror = fail
  r.readAsDataURL(blob)
})

export const loadImage = (src) => new Promise((done, fail) => {
  const img = new Image()
  img.onload = () => done(img)
  img.onerror = () => fail(new Error('That file is not an image this browser can read.'))
  img.src = src
})

export async function fileToImage(file) {
  if (!file.type.startsWith('image/')) throw new Error('Choose an image file.')
  if (file.size > 10 * 1024 * 1024) throw new Error('Use an image under 10 MB.')
  return loadImage(await blobToDataUrl(file))
}

export function toCanvas(img, max = 1200) {
  const scale = Math.min(1, max / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(img.width * scale))
  c.height = Math.max(1, Math.round(img.height * scale))
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.fillStyle = '#fff' // transparent images would otherwise read as black
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.drawImage(img, 0, 0, c.width, c.height)
  return c
}

export function decodeCanvas(c) {
  const { data, width, height } = c.getContext('2d').getImageData(0, 0, c.width, c.height)
  const found = jsQR(data, width, height)
  if (!found) return null
  return { ...found, text: new TextDecoder().decode(new Uint8Array(found.binaryData)) }
}

export function describe(text) {
  if (/^https?:\/\//i.test(text)) return 'Web link'
  if (/^WIFI:/i.test(text)) return 'WiFi network'
  if (/^BEGIN:VCARD/i.test(text)) return 'Contact card'
  if (/^mailto:/i.test(text)) return 'Email'
  if (/^tel:/i.test(text)) return 'Phone number'
  if (/^geo:/i.test(text)) return 'Location'
  return 'Plain text'
}

export function download(blob, name) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
