import { useState } from 'react'
import { DEFAULTS } from './style.js'

const Select = ({ label, value, onChange, options }) => (
  <label className="block text-sm font-medium">{label}
    <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  </label>
)

export default function DesignControls({ style, setStyle }) {
  const [logoError, setLogoError] = useState('')
  const set = (key) => (value) => setStyle((s) => ({ ...s, [key]: value }))

  const addLogo = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 1024 * 1024)
      return setLogoError('Use a PNG, JPG or WebP image under 1 MB.')
    setLogoError('')
    const reader = new FileReader()
    reader.onload = () => set('logo')(reader.result)
    reader.onerror = () => setLogoError('Could not read that image.')
    reader.readAsDataURL(file)
  }

  return (
    <details className="card">
      <summary className="cursor-pointer font-semibold">Customize design</summary>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {[['dark', 'Code color'], ['light', 'Background color']].map(([key, label]) => (
          <label key={key} className="flex items-center justify-between text-sm font-medium">{label}
            <input type="color" value={style[key]} onChange={(e) => set(key)(e.target.value)} />
          </label>
        ))}
        <Select label="Dot style" value={style.dots} onChange={set('dots')}
          options={[['square', 'Square'], ['rounded', 'Rounded'], ['dots', 'Dots']]} />
        <Select label="Corner style" value={style.corners} onChange={set('corners')}
          options={[['square', 'Square'], ['extra-rounded', 'Rounded']]} />
        <Select label="Error correction" value={style.logo ? 'H' : style.level} onChange={set('level')}
          options={[['L', 'L (smallest)'], ['M', 'M (standard)'], ['Q', 'Q (stronger)'], ['H', 'H (strongest)']]} />
        <Select label="Download size" value={style.size} onChange={(v) => set('size')(Number(v))}
          options={[[512, 'Small (512 px)'], [1024, 'Medium (1024 px)'], [2048, 'Large (2048 px)']]} />
        <label className="block text-sm font-medium">Margin: {style.margin}
          <input type="range" min="1" max="8" value={style.margin} className="w-full"
            onChange={(e) => set('margin')(Number(e.target.value))} />
        </label>
        <label className="block text-sm font-medium">Logo (stays on your device)
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={addLogo} className="mt-1 block w-full text-sm" />
        </label>
      </div>
      {style.logo && <p className="mt-3 text-sm text-amber-700">With a logo, error correction is set to H. Test the code before printing.</p>}
      {logoError && <p role="alert" className="mt-3 text-sm text-red-700">{logoError}</p>}
      <div className="mt-4 flex gap-2">
        {style.logo && <button className="btn-secondary" onClick={() => set('logo')('')}>Remove logo</button>}
        <button className="btn-secondary" onClick={() => setStyle(DEFAULTS)}>Reset design</button>
      </div>
    </details>
  )
}
