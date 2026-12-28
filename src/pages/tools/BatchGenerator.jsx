import { useState } from 'react'
import JSZip from 'jszip'
import { ToolPage } from './common.jsx'
import { DEFAULTS, fits } from '../../components/qr/style.js'
import { download, makeQrBlob } from '../../utils/qrImage.js'
import { toUrl } from '../../utils/validate.js'

const LIMIT = 200
const csvCell = (s) => `"${String(s).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`
const firstCell = (line) => (line.startsWith('"') ? line.slice(1).split(/"(?!")/)[0].replace(/""/g, '"') : line.split(',')[0])

export default function BatchGenerator() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState('url')
  const [dark, setDark] = useState(DEFAULTS.dark)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const lines = input.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  const rows = lines.map((line, i) => {
    const raw = mode === 'url' ? firstCell(line) : line
    const value = mode === 'url' ? toUrl(raw) : raw
    const error = !value ? 'Not a valid web address' : !fits(value, 'M') ? 'Too long for one code' : ''
    return { row: i + 1, raw, value, error }
  })
  const good = rows.filter((r) => !r.error)

  const upload = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 200 * 1024) return setStatus('Use a file under 200 KB.')
    setInput(await file.text())
  }

  const generate = async () => {
    setBusy(true)
    try {
      const zip = new JSZip()
      for (const [n, r] of good.entries()) {
        setStatus(`Making ${n + 1} of ${good.length}...`)
        zip.file(`qr-${String(r.row).padStart(3, '0')}.png`, await makeQrBlob(r.value, { ...DEFAULTS, dark }))
      }
      const report = ['row,content,status', ...rows.map((r) => [r.row, csvCell(r.raw), r.error || 'created'].join(','))].join('\n')
      zip.file('report.csv', report)
      download(await zip.generateAsync({ type: 'blob' }), 'smartqr-batch.zip')
      setStatus(`Downloaded ${good.length} codes. ${rows.length - good.length} skipped (see report.csv).`)
    } catch {
      setStatus('Could not create the ZIP. Try fewer rows.')
    }
    setBusy(false)
  }

  return (
    <ToolPage title="Batch QR generator" intro={`Make up to ${LIMIT} codes at once and download them as a ZIP with a report.`}>
      <div className="card space-y-3">
        <label className="block text-sm font-medium">Content type
          <select className="input" value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="url">Web links (first column of a CSV)</option>
            <option value="text">Plain text (one code per line)</option>
          </select>
        </label>
        <label className="block text-sm font-medium">One item per line
          <textarea rows="7" className="input" value={input} onChange={(e) => setInput(e.target.value)} />
        </label>
        <label className="block text-sm font-medium">Or load a CSV or text file <input type="file" accept=".csv,.txt" onChange={upload} /></label>
        <label className="flex items-center gap-2 text-sm font-medium">Code color <input type="color" value={dark} onChange={(e) => setDark(e.target.value)} /></label>
      </div>
      {rows.length > LIMIT && <p role="alert" className="text-red-700">Too many rows. The limit is {LIMIT}.</p>}
      {rows.filter((r) => r.error).map((r) => <p key={r.row} className="text-sm text-red-700">Row {r.row}: {r.error} ({r.raw.slice(0, 60)})</p>)}
      <button className="btn-primary" disabled={busy || !good.length || rows.length > LIMIT} onClick={generate}>Download {good.length} codes</button>
      <p role="status" className="text-sm">{status}</p>
    </ToolPage>
  )
}
