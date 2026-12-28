import { useState } from 'react'
import { ImagePicker, ToolPage } from './common.jsx'
import Result from './Result.jsx'
import { decodeCanvas, toCanvas } from '../../utils/qrImage.js'

export default function Decoder() {
  const [text, setText] = useState(null)
  return (
    <ToolPage title="QR decoder" intro="See what is inside a QR code image before you use it.">
      <ImagePicker onImage={(img) => {
        setText(null)
        const found = decodeCanvas(toCanvas(img))
        if (!found) throw new Error('No QR code found. Try a sharper, closer image with one code in it.')
        setText(found.text)
      }} />
      {text !== null && <Result text={text} />}
    </ToolPage>
  )
}
