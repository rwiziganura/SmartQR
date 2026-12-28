import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ToolPage } from './tools/common.jsx'
import { TEMPLATES } from '../data/templates.js'
import { GENERATORS } from '../features/generators/index.js'
import { DEFAULTS, contrast, fits } from '../components/qr/style.js'
import { blobToDataUrl, makeQrBlob } from '../utils/qrImage.js'

export default function PrintStudio() {
  const [params] = useSearchParams()
  const template = TEMPLATES.find((t) => t.id === params.get('template')) || TEMPLATES[TEMPLATES.length - 1]
  return <Studio key={template.id} template={template} />
}

function Studio({ template }) {
  const generator = GENERATORS.find((g) => g.id === template.type)
  const [values, setValues] = useState({})
  const [heading, setHeading] = useState(template.heading)
  const [text, setText] = useState(template.text)
  const [color, setColor] = useState(template.color)
  const [paper, setPaper] = useState('a4')
  const [orientation, setOrientation] = useState('portrait')
  const [perPage, setPerPage] = useState(1)
  const [png, setPng] = useState('')
  const [status, setStatus] = useState('')
  const result = generator.build(values)
  const readable = contrast(color, '#ffffff') >= 4
  const content = result.text && fits(result.text, 'M') ? result.text : ''

  useEffect(() => {
    let stale = false
    setPng('')
    if (content) makeQrBlob(content, { ...DEFAULTS, dark: color }).then(blobToDataUrl)
      .then((url) => !stale && setPng(url), () => !stale && setStatus('Could not make the code.'))
    return () => { stale = true }
  }, [content, color])

  const savePdf = async () => {
    try {
      const { jsPDF } = await import('jspdf')
      const pdf = new jsPDF({ unit: 'mm', format: paper, orientation })
      const W = pdf.internal.pageSize.getWidth(), H = pdf.internal.pageSize.getHeight()
      const cols = perPage === 1 ? 1 : 2, rows = perPage === 4 ? 2 : 1
      const w = W / cols, h = H / rows
      for (let i = 0; i < perPage; i++) {
        const x = (i % cols) * w, y = Math.floor(i / cols) * h
        const size = Math.min(w * 0.7, h * 0.55, 130)
        pdf.setTextColor(color).setFontSize(perPage === 1 ? 30 : 18)
        pdf.text(pdf.splitTextToSize(heading, w - 16), x + w / 2, y + h * 0.14, { align: 'center' })
        pdf.addImage(png, 'PNG', x + (w - size) / 2, y + h * 0.26, size, size)
        pdf.setFontSize(perPage === 1 ? 16 : 11)
        pdf.text(pdf.splitTextToSize(text, w - 16), x + w / 2, y + h * 0.26 + size + 10, { align: 'center' })
        if (perPage > 1) pdf.setDrawColor(200).rect(x, y, w, h)
      }
      pdf.save(`${template.id}-sign.pdf`)
      setStatus('PDF downloaded.')
    } catch {
      setStatus('Could not create the PDF.')
    }
  }

  const field = (label, value, set) => (
    <label className="block text-sm font-medium">{label}<input className="input" maxLength="80" value={value} onChange={(e) => set(e.target.value)} /></label>
  )
  const select = (label, value, set, options) => (
    <label className="block text-sm font-medium">{label}
      <select className="input" value={value} onChange={(e) => set(e.target.value)}>{options.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select>
    </label>
  )

  return (
    <ToolPage title={`Print Studio: ${template.title}`} intro="Fill in the details, check the preview, then download a print-ready PDF.">
      <div className="card space-y-3">
        {generator.fields.filter((f) => !f.hide?.(values)).map((f) => f.type === 'checkbox'
          ? <label key={f.name} className="flex gap-2 text-sm"><input type="checkbox" checked={!!values[f.name]} onChange={(e) => setValues({ ...values, [f.name]: e.target.checked })} />{f.label}</label>
          : f.options ? <div key={f.name}>{select(f.label, values[f.name] ?? f.options[0][0], (v) => setValues({ ...values, [f.name]: v }), f.options)}</div>
          : <label key={f.name} className="block text-sm font-medium">{f.label}
              <input className="input" autoComplete="off" type={f.type === 'password' ? 'password' : 'text'} placeholder={f.placeholder}
                value={values[f.name] ?? ''} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
            </label>)}
        {Object.values(values).some(Boolean) && result.error && <p className="text-sm text-red-700">{result.error}</p>}
      </div>
      <div className="card grid gap-3 sm:grid-cols-2">
        {field('Heading', heading, setHeading)}
        {field('Instructions', text, setText)}
        {select('Paper', paper, setPaper, [['a4', 'A4'], ['letter', 'US Letter']])}
        {select('Orientation', orientation, setOrientation, [['portrait', 'Portrait'], ['landscape', 'Landscape']])}
        {select('Signs per page', perPage, (v) => setPerPage(Number(v)), [[1, '1'], [2, '2'], [4, '4']])}
        <label className="flex items-center gap-2 text-sm font-medium">Color <input type="color" value={color} onChange={(e) => setColor(e.target.value)} /></label>
      </div>
      {!readable && <p className="text-sm text-amber-700">That color is too light to scan reliably on white.</p>}
      <div className="card text-center" style={{ color }}>
        <p className="text-2xl font-bold">{heading}</p>
        {png ? <img src={png} alt="Sign QR code" className="mx-auto w-56" /> : <p className="py-12 text-slate-500">Fill in the details to see the code.</p>}
        <p>{text}</p>
      </div>
      <button className="btn-primary" disabled={!png} onClick={savePdf}>Download PDF</button>
      <p role="status" className="text-sm">{status}</p>
      <p className="text-sm text-slate-500">Print one copy and scan it before printing many. PDF fonts cover Western European characters only.</p>
    </ToolPage>
  )
}
