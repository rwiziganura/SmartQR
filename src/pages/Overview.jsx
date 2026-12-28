import { useMeta } from '../hooks/useMeta.js'
import GeneratorCards from '../components/common/GeneratorCards.jsx'

export default function Overview() {
  useMeta('QR Code Generators - SmartQR', 'Eight free QR code generators.')
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Choose a QR code type</h1>
      <GeneratorCards />
    </>
  )
}
