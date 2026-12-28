import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import GeneratorCards from '../components/common/GeneratorCards.jsx'
import { FAQ } from '../data/faq.js'
import { TOOLS } from '../data/tools.js'
import { ARTICLES } from '../data/articles.js'
import { useMeta } from '../hooks/useMeta.js'

export default function Home() {
  useMeta('SmartQR - Free QR Code Generator', 'Make, customize, check and print QR codes for free.')
  return (
    <div className="space-y-16">
      <section className="py-8 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Create the perfect QR code in seconds.</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">Make, customize and download QR codes for personal use, education and business.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/generator/url" className="btn-primary">Create a QR code</Link>
          <Link to="/generator" className="btn-secondary">See all eight types</Link>
        </div>
      </section>

      <section aria-labelledby="types">
        <h2 id="types" className="mb-4 text-2xl font-bold">What do you want to share?</h2>
        <GeneratorCards />
      </section>

      <section aria-labelledby="tools">
        <h2 id="tools" className="mb-4 text-2xl font-bold">Check and manage your codes</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[...TOOLS, ['/print-studio', 'Print Studio', 'Design a sign and export a PDF.'], ['/templates', 'Templates', 'Start from an editable sign.'], ['/projects', 'My projects', 'Save codes in this browser.']].map(([to, name, about]) => (
            <Link key={to} to={to} className="card"><h3 className="font-semibold">{name}</h3><p className="text-sm text-slate-600">{about}</p></Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="how">
        <h2 id="how" className="mb-4 text-2xl font-bold">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {['Choose a QR code type.', 'Enter your details and pick a design.', 'Download, share or print it.'].map((step, i) => (
            <li key={step} className="card"><span className="text-2xl font-bold text-indigo-600">{i + 1}</span><p className="mt-2">{step}</p></li>
          ))}
        </ol>
      </section>

      <section className="card flex gap-4">
        <ShieldCheck className="shrink-0 text-emerald-600" aria-hidden />
        <div>
          <h2 className="font-bold">Your details stay on your device</h2>
          <p className="text-slate-600">These codes are made in your browser. What you type and any logo you add are not uploaded. Opening a test link does visit that site.</p>
        </div>
      </section>

      <section aria-labelledby="guides">
        <h2 id="guides" className="mb-4 text-2xl font-bold">Guides</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {ARTICLES.slice(0, 3).map((a) => <Link key={a.slug} to={`/learn/${a.slug}`} className="card"><h3 className="font-semibold">{a.title}</h3><p className="text-sm text-slate-600">{a.description}</p></Link>)}
        </div>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-2xl font-bold">Questions</h2>
        <div className="space-y-2">
          {FAQ.map(([q, a]) => (
            <details key={q} className="card"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-slate-600">{a}</p></details>
          ))}
        </div>
      </section>
    </div>
  )
}
