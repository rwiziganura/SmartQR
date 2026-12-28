import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, QrCode, X } from 'lucide-react'

const links = [['/', 'Home'], ['/generator', 'Generator'], ['/tools', 'Tools'], ['/print-studio', 'Print Studio'], ['/templates', 'Templates'], ['/learn', 'Learn'], ['/projects', 'My Projects']]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])

  const nav = links.map(([to, label]) => (
    <NavLink key={to} to={to} end={to === '/'}
      className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'}`}>
      {label}
    </NavLink>
  ))

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <QrCode className="text-indigo-600" aria-hidden /> SmartQR
          </Link>
          <nav aria-label="Main" className="hidden gap-1 lg:flex">{nav}</nav>
          <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pb-3 lg:hidden">{nav}</nav>}
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8"><Outlet /></main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        <div className="mb-2 flex flex-wrap justify-center gap-4 px-4">
          {[['/about', 'About'], ['/contact', 'Contact'], ['/pricing', 'Pricing'], ['/privacy', 'Privacy'], ['/cookies', 'Cookies'], ['/terms', 'Terms']].map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        </div>
        SmartQR (working name). Create. Customize. Share.
      </footer>
    </div>
  )
}
