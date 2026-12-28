// Projects live in this browser's localStorage. File format: { app: 'smartqr', version: 1, projects: [...] }
import { GENERATORS } from '../generators/index.js'
import { DEFAULTS } from '../../components/qr/style.js'

const KEY = 'smartqr.projects'
const HEX = /^#[0-9a-f]{6}$/i
const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '')
const pick = (v, list, fallback) => (list.includes(v) ? v : fallback)

function cleanStyle(s = {}) {
  return {
    dark: HEX.test(s.dark) ? s.dark : DEFAULTS.dark,
    light: HEX.test(s.light) ? s.light : DEFAULTS.light,
    dots: pick(s.dots, ['square', 'rounded', 'dots'], 'square'),
    corners: pick(s.corners, ['square', 'extra-rounded'], 'square'),
    level: pick(s.level, ['L', 'M', 'Q', 'H'], 'M'),
    size: pick(s.size, [512, 1024, 2048], 1024),
    margin: Number.isInteger(s.margin) && s.margin >= 1 && s.margin <= 8 ? s.margin : 4,
    logo: typeof s.logo === 'string' && /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(s.logo) && s.logo.length < 1_500_000 ? s.logo : '',
  }
}

// Keeps only known fields. WiFi passwords are never kept.
function cleanItem(item) {
  const g = GENERATORS.find((x) => x.id === item?.type)
  if (!g) return null
  const values = {}
  for (const name of [...g.fields.map((f) => f.name), 'caption']) {
    const v = item.values?.[name]
    if (name === 'password' || v === undefined) continue
    values[name] = typeof v === 'boolean' ? v : text(v, 2000)
  }
  return { id: text(item.id, 60) || crypto.randomUUID(), type: g.id, values, style: cleanStyle(item.style) }
}

export function parseProjects(json) {
  const data = JSON.parse(json)
  if (data?.app !== 'smartqr' || data.version !== 1 || !Array.isArray(data.projects) || data.projects.length > 100)
    throw new Error('This is not a SmartQR version 1 project file.')
  return data.projects.map((p) => {
    if (!p || !Array.isArray(p.items) || p.items.length > 200) throw new Error('A project in this file is invalid.')
    return { id: crypto.randomUUID(), name: text(p.name, 80) || 'Untitled', items: p.items.map(cleanItem).filter(Boolean) }
  })
}
export const serialize = (projects) => JSON.stringify({ app: 'smartqr', version: 1, projects }, null, 2)

export function loadProjects() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}
export function saveProjects(projects) {
  try { localStorage.setItem(KEY, JSON.stringify(projects)); return true } catch { return false }
}

export function addToProject(name, item) {
  const projects = loadProjects()
  let project = projects.find((p) => p.name === name)
  if (!project) projects.push((project = { id: crypto.randomUUID(), name, items: [] }))
  const next = cleanItem(item)
  const i = project.items.findIndex((x) => x.id === next.id)
  if (i < 0) project.items.push(next)
  else project.items[i] = next
  return saveProjects(projects)
}
