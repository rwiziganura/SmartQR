import { useState } from 'react'
import { fileToImage } from '../../utils/qrImage.js'
import { useMeta } from '../../hooks/useMeta.js'

export function ToolPage({ title, intro, children }) {
  useMeta(`${title} - SmartQR`, intro)
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-slate-600">{intro}</p>
      {children}
    </div>
  )
}

export function ImagePicker({ onImage }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const pick = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setError(''); setBusy(true)
    try { await onImage(await fileToImage(file)) } catch (x) { setError(x.message) }
    setBusy(false)
  }
  return (
    <label className="card block text-sm font-medium">Choose a QR code image (stays on your device)
      <input type="file" accept="image/*" onChange={pick} className="mt-2 block w-full" />
      {busy && <span role="status">Reading...</span>}
      {error && <span role="alert" className="mt-2 block text-red-700">{error}</span>}
    </label>
  )
}
