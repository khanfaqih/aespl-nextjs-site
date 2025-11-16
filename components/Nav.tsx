'use client'
import { useState } from 'react'
import { Phone, Menu, X, ArrowRight } from 'lucide-react'

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
    {children}
  </a>
)

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-amber-700"></div>
          <div>
            <div className="text-lg font-bold tracking-tight">AESPL</div>
            <div className="text-[11px] uppercase tracking-wide text-gray-500">Aspire Ecopro Solutions Pvt. Ltd.</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/products">Products</NavLink>
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/facilities">Facilities</NavLink>
          <NavLink href="/quality">Quality</NavLink>
          <NavLink href="/industries">Industries</NavLink>
          <NavLink href="/gallery">Gallery</NavLink>
          <NavLink href="/case-studies">Case Studies</NavLink>
          <NavLink href="/gallery">Gallery</NavLink>
          <NavLink href="/case-studies">Case Studies</NavLink>
          <NavLink href="/resources">Resources</NavLink>
          <NavLink href="/spec-sheet">Spec Sheet</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <a href="/contact" className="rounded-2xl bg-amber-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-800">Get a Quote</a>
          <a href="tel:+919920630284" className="rounded-2xl border border-gray-200 px-4 py-2 text-sm font-semibold hover:bg-gray-50 flex items-center gap-2"><Phone className="h-4 w-4"/> +91 99206 30284</a>
        </div>
        <button className="md:hidden rounded-xl border border-gray-200 p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-2 flex flex-wrap gap-2">
            {['/','/about','/products','/services','/facilities','/quality','/industries','/gallery','/case-studies','/resources','/spec-sheet','/contact'].map((href, i) => (
              <a key={i} href={href} className="w-full rounded-lg px-3 py-2 text-sm hover:bg-gray-50" onClick={() => setOpen(false)}>
                {href === '/' ? 'Home' : href.replace('/','').replace(/^[a-z]/, c=>c.toUpperCase())}
              </a>
            ))}
            <a href="/contact" className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-700 px-4 py-2 text-sm font-semibold text-white">Get a Quote <ArrowRight className="h-4 w-4"/></a>
          </div>
        </div>
      )}
    </header>
  )
}
