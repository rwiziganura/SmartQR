import { useState } from 'react'
import { Link } from 'react-router-dom'
import { addToProject } from '../../features/projects/store.js'

export default function SaveToProject({ item, disabled, initial }) {
  const [name, setName] = useState(initial || 'My project')
  const [status, setStatus] = useState('')
  return (
    <div className="card space-y-2">
      <label className="block text-sm font-medium">Project name<input className="input" maxLength="80" value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button className="btn-secondary" disabled={disabled || !name.trim()}
        onClick={() => setStatus(addToProject(name.trim(), item) ? 'Saved in this browser.' : 'This browser could not save it.')}>Save to project</button>
      <p role="status" className="text-sm">{status} {status && <Link className="underline" to="/projects">View projects</Link>}</p>
      {item.type === 'wifi' && <p className="text-xs text-slate-500">The WiFi password is not saved. You will need to type it again.</p>}
    </div>
  )
}
