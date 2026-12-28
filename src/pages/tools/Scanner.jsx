import { useEffect, useRef, useState } from 'react'
import { ToolPage } from './common.jsx'
import Result from './Result.jsx'
import { decodeCanvas } from '../../utils/qrImage.js'

export default function Scanner() {
  const video = useRef(null)
  const [on, setOn] = useState(false)
  const [text, setText] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!on) return
    let stream, timer, stopped = false
    const canvas = document.createElement('canvas')
    const tick = () => {
      const v = video.current
      if (stopped || !v) return
      if (v.videoWidth) {
        canvas.width = v.videoWidth; canvas.height = v.videoHeight
        canvas.getContext('2d', { willReadFrequently: true }).drawImage(v, 0, 0)
        const found = decodeCanvas(canvas)
        if (found) { setText(found.text); setOn(false); return }
      }
      timer = setTimeout(tick, 200)
    }
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'environment' } })
      .then(async (s) => {
        if (stopped) return s.getTracks().forEach((t) => t.stop())
        stream = s
        video.current.srcObject = s
        await video.current.play()
        tick()
      })
      .catch(() => { setError('Camera access was refused or no camera is available. Use the decoder with a photo instead.'); setOn(false) })
    if (!navigator.mediaDevices) { setError('This browser cannot use the camera here. It needs HTTPS or localhost.'); setOn(false) }
    return () => { stopped = true; clearTimeout(timer); stream?.getTracks().forEach((t) => t.stop()) }
  }, [on])

  return (
    <ToolPage title="QR scanner" intro="Scan a code with your camera. Video is processed on your device.">
      <button className="btn-primary" onClick={() => { setText(null); setError(''); setOn(!on) }}>
        {on ? 'Stop camera' : 'Start camera'}
      </button>
      {on && <video ref={video} playsInline muted className="w-full rounded-2xl bg-black" />}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {text !== null && <Result text={text} />}
    </ToolPage>
  )
}
