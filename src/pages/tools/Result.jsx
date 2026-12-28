import { useState } from 'react'
import { describe } from '../../utils/qrImage.js'
import { urlWarning } from '../../utils/validate.js'

export default function Result({ text }) {
  const [copied, setCopied] = useState('')
  const kind = describe(text)
  let warning = ''
  if (kind === 'Web link') {
    try { warning = urlWarning(new URL(text).href) } catch { warning = 'This link is malformed.' }
  }
  return (
    <div className="card space-y-3" role="status">
      <p className="font-semibold">Found: {kind}</p>
      <pre className="whitespace-pre-wrap break-all rounded-lg bg-slate-100 p-3 text-sm">{text}</pre>
      {warning && <p className="text-sm text-amber-700">{warning}</p>}
      <div className="flex gap-2">
        <button className="btn-secondary" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied('Copied.'), () => setCopied('Could not copy.'))}>Copy</button>
        {kind === 'Web link' && <a className="btn-primary" href={text} target="_blank" rel="noopener noreferrer">Open link</a>}
      </div>
      <p className="text-sm text-slate-500">{copied || 'Check the address before opening. A code can point anywhere.'}</p>
    </div>
  )
}
