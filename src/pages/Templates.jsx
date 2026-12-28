import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ToolPage } from './tools/common.jsx'
import { TEMPLATES } from '../data/templates.js'

export default function Templates() {
  const [query, setQuery] = useState('')
  const shown = TEMPLATES.filter((t) => `${t.title} ${t.category} ${t.heading}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <ToolPage title="Printable templates" intro="Pick a sign, edit the words and colors, then export a PDF.">
      <label className="block text-sm font-medium">Search templates<input className="input" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      {!shown.length && <p>No template matches that search.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {shown.map((t) => (
          <div key={t.id} className="card space-y-2 text-center">
            <p className="text-xl font-bold" style={{ color: t.color }}>{t.heading}</p>
            <p className="text-sm">{t.text}</p>
            <p className="text-xs text-slate-500">{t.title} · {t.category}</p>
            <Link className="btn-primary" to={`/print-studio?template=${t.id}`}>Use template</Link>
          </div>
        ))}
      </div>
    </ToolPage>
  )
}
