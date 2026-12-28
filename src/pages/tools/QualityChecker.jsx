import { useState } from 'react'
import { ImagePicker, ToolPage } from './common.jsx'
import { decodeCanvas, toCanvas } from '../../utils/qrImage.js'

function analyse(img) {
  const canvas = toCanvas(img)
  const found = decodeCanvas(canvas)
  const checks = [[found ? 'pass' : 'fail', 'Readable', found ? 'The image decodes here.' : 'No code could be read. Use a sharper image, more contrast or a smaller logo.']]
  const small = Math.min(img.width, img.height)
  checks.push([small >= 500 ? 'pass' : 'warn', 'Resolution', `${img.width} x ${img.height} px. ${small >= 500 ? 'Enough for small prints.' : 'Export at least 500 px for printing.'}`])
  if (!found) return checks

  const { data, width, height } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height)
  const lum = []
  for (let i = 0; i < data.length; i += 4) lum.push(0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2])
  const sorted = [...lum].sort((a, b) => a - b)
  const dark = sorted[Math.floor(sorted.length * 0.1)], light = sorted[Math.floor(sorted.length * 0.9)]
  const diff = light - dark
  checks.push([diff > 150 ? 'pass' : diff > 80 ? 'warn' : 'fail', 'Contrast', diff > 150 ? 'Dark and light areas are clearly different.' : 'Make the code darker or the background lighter.'])

  // Quiet zone: how far the code's corners are from the image edge, in modules.
  const p = found.location
  const xs = [p.topLeftCorner, p.topRightCorner, p.bottomLeftCorner, p.bottomRightCorner].map((c) => c.x)
  const ys = [p.topLeftCorner, p.topRightCorner, p.bottomLeftCorner, p.bottomRightCorner].map((c) => c.y)
  const modules = 17 + 4 * found.version
  const size = (Math.max(...xs) - Math.min(...xs)) / modules
  const gap = Math.min(Math.min(...xs), Math.min(...ys), width - Math.max(...xs), height - Math.max(...ys)) / size
  checks.push([gap >= 3.5 ? 'pass' : 'warn', 'Margin', `About ${Math.max(0, gap).toFixed(1)} modules inside this image. Aim for 4 or more.`])
  checks.push([found.version <= 10 ? 'pass' : 'warn', 'Density', `${modules} x ${modules} modules. ${found.version <= 10 ? 'Not too dense.' : 'Dense codes need larger printing. Shorten the content.'}`])
  return checks
}

const MARK = { pass: ['Passed', 'text-emerald-700'], warn: ['Warning', 'text-amber-700'], fail: ['Failed', 'text-red-700'] }

export default function QualityChecker() {
  const [checks, setChecks] = useState([])
  return (
    <ToolPage title="QR quality checker" intro="Check a code image for common problems before printing.">
      <ImagePicker onImage={(img) => setChecks(analyse(img))} />
      {checks.map(([level, name, detail]) => (
        <div key={name} className="card">
          <p className={`font-semibold ${MARK[level][1]}`}>{MARK[level][0]}: {name}</p>
          <p className="text-sm text-slate-600">{detail}</p>
        </div>
      ))}
      <p className="text-sm text-slate-500">Passing does not guarantee every device will scan it. Test a printed copy. Logo coverage and decoration are judged only by whether the code still reads.</p>
    </ToolPage>
  )
}
