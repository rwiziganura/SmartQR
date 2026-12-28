import { Link, useParams } from 'react-router-dom'
import { ARTICLES } from '../data/articles.js'
import { useMeta } from '../hooks/useMeta.js'
import AdSlot from '../components/common/AdSlot.jsx'
import { NotFound } from './Info.jsx'

export function Learn() {
  useMeta('Learn about QR codes - SmartQR', 'Practical guides to making, printing and scanning QR codes.')
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-bold">Learning center</h1>
      {ARTICLES.map((a) => (
        <Link key={a.slug} to={`/learn/${a.slug}`} className="card block hover:border-indigo-500"><h2 className="font-bold">{a.title}</h2><p className="text-sm text-slate-600">{a.description}</p></Link>
      ))}
    </div>
  )
}

export function Article() {
  const { slug } = useParams()
  const article = ARTICLES.find((a) => a.slug === slug)
  return article ? <Body article={article} /> : <NotFound />
}

function Body({ article }) {
  useMeta(`${article.title} - SmartQR`, article.description)
  return (
    <article className="mx-auto max-w-2xl space-y-6 leading-7">
      <header><h1 className="text-3xl font-bold">{article.title}</h1><p className="mt-2 text-slate-600">{article.description}</p></header>
      {article.sections.map(([heading, paragraphs]) => (
        <section key={heading} className="space-y-3"><h2 className="text-xl font-bold">{heading}</h2>{paragraphs.map((p) => <p key={p}>{p}</p>)}</section>
      ))}
      <Link className="btn-primary" to={article.tool[0]}>{article.tool[1]}</Link>
      <AdSlot />
    </article>
  )
}
