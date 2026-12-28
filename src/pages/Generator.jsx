import { useState } from 'react'
import { NavLink, useLocation, useParams } from 'react-router-dom'
import { GENERATORS } from '../features/generators/index.js'
import QrPanel from '../components/qr/QrPanel.jsx'
import DesignControls from '../components/qr/DesignControls.jsx'
import { DEFAULTS } from '../components/qr/style.js'
import SaveToProject from '../components/common/SaveToProject.jsx'
import { NotFound } from './Info.jsx'
import { useMeta } from '../hooks/useMeta.js'

export default function Generator() {
  const { type } = useParams()
  const generator = GENERATORS.find((g) => g.id === type)
  // key resets the form when switching type, so one form's data never leaks into another
  return generator ? <Form key={type} generator={generator} /> : <NotFound />
}

function Form({ generator }) {
  const saved = useLocation().state // set when editing from My Projects
  const [values, setValues] = useState(saved?.item.values || {})
  const [style, setStyle] = useState(saved?.item.style || DEFAULTS)
  const [itemId] = useState(() => saved?.item.id || crypto.randomUUID())
  const [showPassword, setShowPassword] = useState(false)
  const result = generator.build(values)
  const touched = Object.values(values).some(Boolean)

  useMeta(`${generator.label} QR Code Generator - SmartQR`, generator.blurb)
  const set = (name, value) => setValues((v) => ({ ...v, [name]: value }))

  return (
    <>
      <nav aria-label="QR types" className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {GENERATORS.map((g) => (
          <NavLink key={g.id} to={`/generator/${g.id}`}
            className={({ isActive }) => `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium ${isActive ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white'}`}>
            {g.label}
          </NavLink>
        ))}
      </nav>
      <h1 className="text-3xl font-bold">{generator.label} QR code</h1>
      <p className="mt-1 text-slate-600">{generator.blurb}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <form className="card space-y-4" onSubmit={(e) => e.preventDefault()} autoComplete="off">
            {generator.fields.filter((f) => !f.hide?.(values)).map((f) => {
              if (f.type === 'checkbox')
                return (
                  <label key={f.name} className="flex items-center gap-2 text-sm font-medium">
                    <input type="checkbox" checked={!!values[f.name]} onChange={(e) => set(f.name, e.target.checked)} /> {f.label}
                  </label>
                )
              const props = {
                className: 'input', value: values[f.name] ?? (f.options ? f.options[0][0] : ''),
                onChange: (e) => set(f.name, e.target.value), placeholder: f.placeholder, inputMode: f.inputMode,
              }
              return (
                <label key={f.name} className="block text-sm font-medium">{f.label}
                  {f.options ? (
                    <select {...props}>{f.options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
                  ) : f.type === 'textarea' ? (
                    <textarea rows="3" {...props} />
                  ) : (
                    <input {...props} autoComplete={f.type === 'password' ? 'new-password' : 'off'}
                      type={f.type === 'password' && !showPassword ? 'password' : 'text'} />
                  )}
                </label>
              )
            })}
            {generator.fields.some((f) => f.type === 'password') && values.security !== 'nopass' && (
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} /> Show password
              </label>
            )}
            <label className="block text-sm font-medium">Title shown on the PDF (optional)
              <input className="input" maxLength="60" value={values.caption ?? ''} onChange={(e) => set('caption', e.target.value)} />
            </label>
            {touched && result.error && <p role="alert" className="text-sm text-red-700">{result.error}</p>}
            {result.warning && <p className="text-sm text-amber-700">{result.warning}</p>}
            {generator.note && <p className="text-sm text-slate-500">{generator.note}</p>}
          </form>
          <DesignControls style={style} setStyle={setStyle} />
          <SaveToProject disabled={!result.text} initial={saved?.project} item={{ id: itemId, type: generator.id, values, style }} />
        </div>
        <QrPanel result={result} style={style} name={generator.id} caption={values.caption} />
      </div>
    </>
  )
}
