import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ToolPage } from './tools/common.jsx'
import { loadProjects, parseProjects, saveProjects, serialize } from '../features/projects/store.js'
import { GENERATORS } from '../features/generators/index.js'
import { download } from '../utils/qrImage.js'

export default function Projects() {
  const [projects, setProjects] = useState(loadProjects)
  const [status, setStatus] = useState('')
  const update = (next) => {
    setProjects(next)
    setStatus(saveProjects(next) ? '' : 'This browser could not save. Export your projects to keep them.')
  }
  const importFile = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error('Use a file under 5 MB.')
      const added = parseProjects(await file.text())
      update([...projects, ...added])
      setStatus(`Imported ${added.length} project(s).`)
    } catch (x) {
      setStatus(x instanceof SyntaxError ? 'That file is not valid JSON.' : x.message)
    }
  }
  return (
    <ToolPage title="My projects" intro="Saved in this browser only. Clearing browser data deletes them, so export a copy.">
      <p className="text-sm text-amber-700">Project files can contain contact details and private links. WiFi passwords are never saved.</p>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn-secondary" disabled={!projects.length} onClick={() => download(new Blob([serialize(projects)], { type: 'application/json' }), 'smartqr-projects.json')}>Export all</button>
        <label className="text-sm font-medium">Import a file <input type="file" accept=".json" onChange={importFile} /></label>
      </div>
      <p role="status" className="text-sm">{status}</p>
      {!projects.length && <p className="card">No projects yet. Make a code, then press "Save to project". <Link className="text-indigo-700 underline" to="/generator">Start here</Link>.</p>}
      {projects.map((p) => (
        <section key={p.id} className="card space-y-2">
          <label className="block text-sm">Project name
            <input className="input" maxLength="80" value={p.name} onChange={(e) => update(projects.map((x) => x.id === p.id ? { ...x, name: e.target.value } : x))} />
          </label>
          {p.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-2 text-sm">
              <span className="truncate">{GENERATORS.find((g) => g.id === item.type)?.label}: {item.values.caption || item.values.url || item.values.ssid || item.values.name || item.values.to || ''}</span>
              <span className="flex gap-3">
                <Link className="text-indigo-700 underline" to={`/generator/${item.type}`} state={{ item, project: p.name }}>Edit</Link>
                <button className="text-red-700 underline" onClick={() => update(projects.map((x) => x.id === p.id ? { ...x, items: x.items.filter((i) => i.id !== item.id) } : x))}>Remove</button>
              </span>
            </div>
          ))}
          <div className="flex gap-2">
            <button className="btn-secondary" onClick={() => update([...projects, { ...p, id: crypto.randomUUID(), name: `${p.name} copy` }])}>Duplicate</button>
            <button className="btn-secondary" onClick={() => confirm(`Delete "${p.name}"?`) && update(projects.filter((x) => x.id !== p.id))}>Delete</button>
          </div>
        </section>
      ))}
    </ToolPage>
  )
}
