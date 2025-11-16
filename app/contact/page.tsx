'use client'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useState } from 'react'

export default function Page() {
  const [status, setStatus] = useState<string|null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form as HTMLFormElement).entries())

    setStatus('Sending…')
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const json = await res.json()
    setStatus(json.ok ? 'Sent! We will get back to you shortly.' : (json.error || 'Something went wrong.'))
    if (json.ok) (form as HTMLFormElement).reset()
  }

  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Contact & Quotes</h1>
        <p className="mt-2 text-gray-600">Tell us about your packaging requirement. Our engineering team responds within one business day.</p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4 max-w-2xl">
          <input name="name" placeholder="Name" required className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <input name="company" placeholder="Company" className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <input name="email" type="email" placeholder="Email" required className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <input name="phone" placeholder="Phone" required className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <input name="city" placeholder="City" className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <select name="interest" className="rounded-xl border border-gray-200 px-3 py-2 text-sm">
            {['Brown Corrugated Boxes','Printed Corrugated Boxes','Partitioned Boxes','White Corrugated Boxes','Triple‑Wall up to 9‑ply','Wooden Packaging','Vehicle Export Packaging','Container Stuffing','Custom Engineering'].map((x,i)=> <option key={i}>{x}</option>)}
          </select>
          <textarea name="message" rows={5} placeholder="Dimensions, flute, GSM/BF, load, printing, order volume, timeline…" className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <button className="inline-flex items-center gap-2 rounded-2xl bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-amber-800">Submit</button>
          {status && <div className="text-sm text-gray-700">{status}</div>}
        </form>
        <div className="mt-10 text-sm text-gray-700">
          Or WhatsApp us: <a className="underline" href="https://wa.me/919920630284">wa.me/919920630284</a>
        </div>
      </main>
      <Footer />
    </div>
  )
}
