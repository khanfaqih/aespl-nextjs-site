'use client'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useState } from 'react'

type Spec = {
  product: string
  length_mm: string
  width_mm: string
  height_mm: string
  flute: string
  gsm: string
  bf: string
  print_colors: string
  quantity: string
  notes: string
}

const defaultSpec: Spec = {
  product: 'Brown Corrugated Box',
  length_mm: '',
  width_mm: '',
  height_mm: '',
  flute: 'C',
  gsm: '140',
  bf: '18',
  print_colors: '1',
  quantity: '500',
  notes: '',
}

export default function Page() {
  const [spec, setSpec] = useState<Spec>(defaultSpec)
  const [preview, setPreview] = useState<string>('')

  function update<K extends keyof Spec>(key: K, value: string) {
    setSpec(prev => ({ ...prev, [key]: value }))
  }

  async function downloadCSV() {
    const res = await fetch('/api/spec-sheet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(spec),
    })
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `aespl-spec-${spec.product.replace(/\s+/g,'-').toLowerCase()}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  function makePreview() {
    const html = `
      <div style="font-family:ui-sans-serif,system-ui;max-width:800px;margin:auto;padding:24px;">
        <h1 style="font-size:20px;margin:0 0 8px 0;">AESPL – Spec Sheet</h1>
        <div style="color:#555;margin-bottom:16px;">Packaging That Delivers—Beyond the Box.</div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${Object.entries(spec).map(([k,v]) => `
            <tr>
              <td style="padding:8px;border:1px solid #eee;font-weight:600;text-transform:capitalize;">${k.replaceAll('_',' ')}</td>
              <td style="padding:8px;border:1px solid #eee;">${(v || '').toString()}</td>
            </tr>
          `).join('')}
        </table>
        <p style="color:#666;margin-top:16px;">For quotes: +91 99206 30284 · sales@aspireecopro.com</p>
      </div>
    `
    setPreview(html)
    const w = window.open('', '_blank', 'width=900,height=700')
    if (w) {
      w.document.write(`<!DOCTYPE html><html><head><title>Spec Preview</title></head><body>${html}</body></html>`)
      w.document.close()
    }
  }

  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Spec Sheet Generator</h1>
        <p className="mt-2 text-gray-600">Generate a downloadable CSV and a print‑friendly preview for quick approvals.</p>

        <form onSubmit={(e)=>e.preventDefault()} className="mt-6 grid gap-4 max-w-3xl">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Product</label>
              <select value={spec.product} onChange={e=>update('product', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm">
                {['Brown Corrugated Box','Printed Corrugated Box','Partitioned Box','White Corrugated Box','Triple‑Wall Corrugated','Wooden Box','Wooden Crate','Wooden Pallet','Plywood Box'].map((x,i)=>(<option key={i}>{x}</option>))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Flute</label>
              <select value={spec.flute} onChange={e=>update('flute', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm">
                {['E','N','C','Triple‑Wall (9‑ply)'].map((x,i)=>(<option key={i}>{x}</option>))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div><label className="text-sm font-medium">Length (mm)</label><input value={spec.length_mm} onChange={e=>update('length_mm', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" /></div>
            <div><label className="text-sm font-medium">Width (mm)</label><input value={spec.width_mm} onChange={e=>update('width_mm', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" /></div>
            <div><label className="text-sm font-medium">Height (mm)</label><input value={spec.height_mm} onChange={e=>update('height_mm', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" /></div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div><label className="text-sm font-medium">Paper GSM</label><select value={spec.gsm} onChange={e=>update('gsm', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm">{['100','120','140','160','180','Duplex'].map((x,i)=>(<option key={i}>{x}</option>))}</select></div>
            <div><label className="text-sm font-medium">BF</label><select value={spec.bf} onChange={e=>update('bf', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm">{['12','16','18','20','22','25','28','30'].map((x,i)=>(<option key={i}>{x}</option>))}</select></div>
            <div><label className="text-sm font-medium">Print Colors</label><select value={spec.print_colors} onChange={e=>update('print_colors', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm">{['0','1','2','3','4'].map((x,i)=>(<option key={i}>{x}</option>))}</select></div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="text-sm font-medium">Quantity (units)</label><input value={spec.quantity} onChange={e=>update('quantity', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" /></div>
            <div><label className="text-sm font-medium">Notes</label><input value={spec.notes} onChange={e=>update('notes', e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" placeholder="Special liners, moisture control, ECT target…" /></div>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={downloadCSV} className="rounded-2xl bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-amber-800">Download CSV</button>
            <button onClick={makePreview} className="rounded-2xl border border-gray-200 px-5 py-2.5 text-sm font-semibold hover:bg-gray-50">Print Preview</button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
