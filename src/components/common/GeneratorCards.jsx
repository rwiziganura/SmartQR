import { Link } from 'react-router-dom'
import { AtSign, Contact, FileText, Link2, MapPin, MessageCircle, Share2, Wifi } from 'lucide-react'
import { GENERATORS } from '../../features/generators/index.js'

const ICONS = { url: Link2, wifi: Wifi, whatsapp: MessageCircle, vcard: Contact, email: AtSign, social: Share2, location: MapPin, file: FileText }

export default function GeneratorCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {GENERATORS.map(({ id, label, blurb }) => {
        const Icon = ICONS[id]
        return (
          <Link key={id} to={`/generator/${id}`} className="card hover:border-indigo-500">
            <Icon className="text-indigo-600" aria-hidden />
            <h3 className="mt-3 font-semibold">{label}</h3>
            <p className="mt-1 text-sm text-slate-600">{blurb}</p>
          </Link>
        )
      })}
    </div>
  )
}
