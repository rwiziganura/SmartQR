import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Overview from './pages/Overview.jsx'
import Generator from './pages/Generator.jsx'
import { About, Contact, Cookies, NotFound, Pricing, Privacy, Terms } from './pages/Info.jsx'
import { Article, Learn } from './pages/Learn.jsx'
import './index.css'

// Heavier tools load only when visited.
const page = (load) => {
  const C = lazy(load)
  return <Suspense fallback={<p role="status">Loading...</p>}><C /></Suspense>
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/generator" element={<Overview />} />
        <Route path="/generator/:type" element={<Generator />} />
        <Route path="/tools" element={page(() => import('./pages/tools/Tools.jsx'))} />
        <Route path="/tools/scanner" element={page(() => import('./pages/tools/Scanner.jsx'))} />
        <Route path="/tools/decoder" element={page(() => import('./pages/tools/Decoder.jsx'))} />
        <Route path="/tools/quality-checker" element={page(() => import('./pages/tools/QualityChecker.jsx'))} />
        <Route path="/tools/stress-tester" element={page(() => import('./pages/tools/StressTester.jsx'))} />
        <Route path="/tools/batch-generator" element={page(() => import('./pages/tools/BatchGenerator.jsx'))} />
        <Route path="/templates" element={page(() => import('./pages/Templates.jsx'))} />
        <Route path="/print-studio" element={page(() => import('./pages/PrintStudio.jsx'))} />
        <Route path="/projects" element={page(() => import('./pages/Projects.jsx'))} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:slug" element={<Article />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>,
)
