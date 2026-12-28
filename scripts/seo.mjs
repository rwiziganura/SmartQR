// Writes robots.txt, and sitemap.xml once VITE_SITE_URL is known.
import fs from 'node:fs'
import { loadEnv } from 'vite'
import { ARTICLES } from '../src/data/articles.js'
import { GENERATORS } from '../src/features/generators/index.js'
import { TOOLS } from '../src/data/tools.js'

const site = (loadEnv('production', process.cwd()).VITE_SITE_URL || '').replace(/\/$/, '')
const paths = ['/', '/generator', ...GENERATORS.map((g) => `/generator/${g.id}`), '/tools', ...TOOLS.map((t) => t[0]),
  '/templates', '/print-studio', '/learn', ...ARTICLES.map((a) => `/learn/${a.slug}`), '/about', '/contact', '/privacy', '/cookies', '/terms', '/pricing']
fs.mkdirSync('public', { recursive: true })
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
if (site) fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
else fs.rmSync('public/sitemap.xml', { force: true })
console.log(site ? `sitemap: ${paths.length} pages` : 'sitemap skipped: set VITE_SITE_URL')
