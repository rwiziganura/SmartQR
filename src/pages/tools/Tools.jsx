import { Link } from 'react-router-dom'
import { ToolPage } from './common.jsx'
import { TOOLS } from '../../data/tools.js'

export default function Tools() {
  return (
    <ToolPage title="QR tools" intro="Read, check and mass-produce QR codes.">
      {TOOLS.map(([to, name, about]) => (
        <Link key={to} to={to} className="card block hover:border-indigo-500"><b>{name}</b><p className="text-sm text-slate-600">{about}</p></Link>
      ))}
    </ToolPage>
  )
}
