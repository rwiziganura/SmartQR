import { useEffect, useRef, useState } from 'react'
import { ImagePicker, ToolPage } from './common.jsx'
import { decodeCanvas, loadImage, toCanvas } from '../../utils/qrImage.js'

const SLIDERS = [
  ['blur', 'Blur (px)', 0, 12, 0], ['rotate', 'Rotation (degrees)', 0, 90, 0], ['tilt', 'Tilt (%)', 0, 60, 0],
  ['scale', 'Resolution (%)', 5, 100, 100], ['contrast', 'Contrast (%)', 10, 100, 100], ['brightness', 'Brightness (%)', 20, 200, 100],
  ['quality', 'JPEG quality (%)', 1, 100, 100],
]
const START = Object.fromEntries(SLIDERS.map(([k, , , , d]) => [k, d]))

async function simulate(img, s) {
  const size = 600
  const src = toCanvas(img, size)
  const out = document.createElement('canvas')
  out.width = out.height = 800
  const ctx = out.getContext('2d', { willReadFrequently: true })
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 800, 800)
  ctx.filter = `blur(${s.blur}px) contrast(${s.contrast}%) brightness(${s.brightness}%)`
  ctx.translate(400, 400); ctx.rotate((s.rotate * Math.PI) / 180)
  // tilt: draw row by row, narrowing towards the top, to imitate viewing at an angle
  for (let y = 0; y < src.height; y += 2) {
    const w = src.width * (1 - (s.tilt / 100) * (1 - y / src.height))
    ctx.drawImage(src, 0, y, src.width, 2, -w / 2, y - src.height / 2, w, 2.5)
  }
  const small = document.createElement('canvas')
  small.width = small.height = Math.max(20, Math.round((800 * s.scale) / 100))
  small.getContext('2d').drawImage(out, 0, 0, small.width, small.height)
  const lossy = await loadImage(small.toDataURL('image/jpeg', s.quality / 100))
  return toCanvas(lossy)
}

export default function StressTester() {
  const [img, setImg] = useState(null)
  const [s, setS] = useState(START)
  const [ok, setOk] = useState(null)
  const view = useRef(null)

  useEffect(() => {
    if (!img) return
    let stale = false
    simulate(img, s).then((c) => {
      if (stale) return
      setOk(Boolean(decodeCanvas(c)))
      view.current.src = c.toDataURL()
    })
    return () => { stale = true }
  }, [img, s])

  return (
    <ToolPage title="QR stress tester" intro="Make your code harder to read and see when it stops decoding.">
      <ImagePicker onImage={(i) => { setS(START); setImg(i) }} />
      {img && (
        <>
          <p role="status" className={`text-lg font-bold ${ok ? 'text-emerald-700' : 'text-red-700'}`}>{ok === null ? 'Testing...' : ok ? 'Still decodes' : 'No longer decodes'}</p>
          <div className="grid grid-cols-2 gap-3">
            <figure><img src={img.src} alt="Original code" className="w-full border" /><figcaption className="text-sm">Original</figcaption></figure>
            <figure><img ref={view} alt="Simulated code" className="w-full border" /><figcaption className="text-sm">Simulated</figcaption></figure>
          </div>
          <div className="card space-y-3">
            {SLIDERS.map(([k, label, min, max]) => (
              <label key={k} className="block text-sm font-medium">{label}: {s[k]}
                <input type="range" min={min} max={max} value={s[k]} className="w-full" onChange={(e) => setS({ ...s, [k]: Number(e.target.value) })} />
              </label>
            ))}
            <p className="text-sm text-slate-500">To imitate distance, lower the resolution. To find what causes a failure, change one slider at a time.</p>
            <button className="btn-secondary" onClick={() => setS(START)}>Reset</button>
          </div>
        </>
      )}
      <p className="text-sm text-slate-500">A simulation does not replace testing a printed code with real phones in real light.</p>
    </ToolPage>
  )
}
