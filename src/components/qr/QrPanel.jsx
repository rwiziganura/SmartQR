import { useEffect, useRef, useState } from 'react'
import QRCodeStyling from 'qr-code-styling'
import { Copy, Download, ExternalLink } from 'lucide-react'
import { contrast, fits, qrOptions } from './style.js'

export default function QrPanel({ result, style, name, caption }) {
  const box = useRef(null)
  const code = useRef(null)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const level = style.logo ? 'H' : style.level
  const tooLong = result.text && !fits(result.text, level)
  const ready = Boolean(result.text) && !tooLong

  useEffect(() => {
    setStatus('')
    box.current.replaceChildren()
    code.current = null
    if (!ready) return
    code.current = new QRCodeStyling(qrOptions(result.text, style))
    code.current.append(box.current)
    const svg = box.current.querySelector('svg')
    if (svg) {
      svg.setAttribute('viewBox', `0 0 ${style.size} ${style.size}`)
      svg.style.cssText = 'width:100%;height:auto'
      svg.setAttribute('role', 'img')
      svg.setAttribute('aria-label', 'Your QR code')
    }
  }, [result.text, style, ready])

  const run = async (action, message) => {
    setBusy(true)
    try {
      await action()
      setStatus(message)
    } catch {
      setStatus('That did not work. Try again, or use another format.')
    }
    setBusy(false)
  }

  const savePdf = async () => {
    const blob = await code.current.getRawData('png')
    const png = await new Promise((done, fail) => {
      const reader = new FileReader()
      reader.onload = () => done(reader.result)
      reader.onerror = fail
      reader.readAsDataURL(blob)
    })
    const { jsPDF } = await import('jspdf') // loaded only when needed
    const pdf = new jsPDF({ unit: 'mm', format: 'a4' })
    if (caption) pdf.setFontSize(20).text(pdf.splitTextToSize(caption, 170), 105, 40, { align: 'center' })
    pdf.addImage(png, 'PNG', 45, 70, 120, 120)
    pdf.setFontSize(14).text('Scan with your phone camera', 105, 205, { align: 'center' })
    pdf.save(`${name}-qr.pdf`)
  }

  return (
    <section className="card text-center lg:sticky lg:top-4 lg:self-start" aria-label="Preview">
      <div ref={box} className={ready ? 'mx-auto max-w-72' : 'hidden'} />
      {!ready && (
        <p className="mx-auto flex aspect-square max-w-72 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-6 text-slate-500">
          {tooLong ? 'That is too much text for one code. Shorten it.' : 'Your QR code will appear here.'}
        </p>
      )}
      {caption && ready && <p className="mt-2 font-semibold">{caption}</p>}
      {contrast(style.dark, style.light) < 4 && (
        <p className="mt-3 text-sm text-amber-700">These colors may not scan. Use a dark code on a light background.</p>
      )}
      {style.margin < 4 && <p className="mt-3 text-sm text-amber-700">A margin under 4 can make scanning harder.</p>}

      <div className="mt-4 grid grid-cols-3 gap-2">
        {['png', 'svg'].map((ext) => (
          <button key={ext} className="btn-primary" disabled={!ready || busy}
            onClick={() => run(() => code.current.download({ name: `${name}-qr`, extension: ext }), `${ext.toUpperCase()} downloaded.`)}>
            <Download size={16} aria-hidden /> {ext.toUpperCase()}
          </button>
        ))}
        <button className="btn-primary" disabled={!ready || busy} onClick={() => run(savePdf, 'PDF downloaded.')}>
          <Download size={16} aria-hidden /> PDF
        </button>
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        <button className="btn-secondary" disabled={!ready}
          onClick={() => run(() => navigator.clipboard.writeText(result.text), 'Copied.')}>
          <Copy size={16} aria-hidden /> Copy content
        </button>
        {ready && result.open && (
          <a className="btn-secondary" href={result.open} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} aria-hidden /> Test destination
          </a>
        )}
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-emerald-700">{status}</p>
      <p className="text-xs text-slate-500">Scan it with a real phone before you print it.</p>
    </section>
  )
}
