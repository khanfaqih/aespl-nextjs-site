'use client'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Section from '@/components/Section'
import Stat from '@/components/Stat'
import Badge from '@/components/Badge'
import { Phone, Download, ArrowRight, Shield, Recycle, Wrench, Factory, Boxes, Package, Truck, Layers, CheckCircle2 } from 'lucide-react'

export default function Page() {
  return (
    <div>
      <Nav />
      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_70%_10%,#f5efe6_0%,transparent_60%)]"/>
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge>Since 1982</Badge>
              <Badge>Corrugated & Wooden</Badge>
              <Badge>Export Packaging</Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Premium Packaging Solutions Since 1982</h1>
            <p className="mt-4 max-w-xl text-lg text-gray-700">Customized corrugated and wooden packaging engineered to protect, present, and optimize cost. Vehicle export packing, container stuffing, and heavy-duty triple-wall up to 9‑ply.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="/contact" className="rounded-2xl bg-amber-700 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-amber-800">Get a Quote</a>
              <a href="/resources/aespl-company-profile.pdf" className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 px-5 py-3 text-sm font-semibold hover:bg-gray-50"><Download className="h-4 w-4"/> Company Profile</a>
              <a href="tel:+919920630284" className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 px-5 py-3 text-sm font-semibold hover:bg-gray-50"><Phone className="h-4 w-4"/> Call Now</a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl border border-gray-100 bg-white shadow-xl">
              <div className="h-full w-full grid grid-cols-2 gap-2 p-2">
                <div className="rounded-2xl bg-[linear-gradient(135deg,#f1f5f9,#e2e8f0)]"/>
                <div className="rounded-2xl bg-[linear-gradient(135deg,#fef3c7,#fde68a)]"/>
                <div className="rounded-2xl bg-[linear-gradient(135deg,#dcfce7,#bbf7d0)]"/>
                <div className="rounded-2xl bg-[linear-gradient(135deg,#e0e7ff,#c7d2fe)]"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="border-y border-gray-100 bg-white/70">
        <div className="mx-auto max-w-7xl px-4 py-5 grid grid-cols-2 md:grid-cols-5 gap-3">
          {['40+ years’ legacy','Eco‑conscious materials','9‑ply triple‑wall','Pharma & FMCG ready','Custom engineering'].map((t,i)=> (
            <div key={i} className="flex items-center justify-center rounded-xl bg-gray-50 px-3 py-2 text-xs md:text-sm text-gray-700">{t}</div>
          ))}
        </div>
      </div>

      <Section id="about" title="About AESPL" subtitle="Legacy since 1982 in corrugated and wooden packaging, delivering customized, cost‑effective secondary & tertiary packaging.">
        <div className="grid gap-6 md:grid-cols-3">
          <Stat k="Mission" v="Quality‑driven & reliable" icon={Shield} />
          <Stat k="Vision" v="100% customer satisfaction" icon={Recycle} />
          <Stat k="Strengths" v="Innovation, Ethics, Teamwork" icon={Wrench} />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3 text-sm">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><div className="font-semibold mb-1">Leadership</div> Saeed Ahmed Khan (Director) · Faqihuddin Khan (Director) · Gufran Gazdhar (Marketing Manager)</div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><div className="font-semibold mb-1">Locations</div> Vasai East / Palghar · Tarapur · Wagholi (Pune)</div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"><div className="font-semibold mb-1">Contact</div> +91 99206 30284 · sales@aspireecopro.com</div>
        </div>
      </Section>

      <Section id="products" title="Products" subtitle="Corrugated & wooden packaging for protection, presentation, and cost optimization.">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {title:'Brown Corrugated Boxes', desc:'Light‑weight strength for cost‑smart shipping.', icon: Boxes},
            {title:'Printed Corrugated Boxes', desc:'Branding meets durability.', icon: Package},
            {title:'Partitioned Boxes', desc:'Zero‑damage bottle & vial transit.', icon: Layers},
            {title:'White Corrugated Boxes', desc:'Premium presentation with robust strength.', icon: Package},
            {title:'Triple‑Wall up to 9‑ply', desc:'Engineered for SKD/CKD & heavy equipment.', icon: Shield},
            {title:'Wooden Packaging', desc:'Seaworthy boxes, crates, pallets, plywood.', icon: Factory}
          ].map((p,i)=> (
            <div key={i} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-50">{p.icon && <p.icon className="h-6 w-6"/>}</div>
              <div className="text-lg font-semibold">{p.title}</div>
              <p className="mt-1 text-sm text-gray-600">{p.desc}</p>
              <div className="mt-4 flex gap-2">
                <a href="/contact" className="text-sm font-semibold text-amber-800 hover:underline inline-flex items-center gap-1">Get a Quote <ArrowRight className="h-4 w-4"/></a>
                <a href="/resources" className="text-sm text-gray-600 hover:underline">Spec Sheet</a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="services" title="Services" subtitle="Vehicle export packing, container stuffing & securing, custom engineering & prototyping.">
        <div className="grid gap-6 md:grid-cols-3">
          {[{title:'Vehicle Export Packaging',desc:'2W/3W/4W & tractor; lashing, palletizing, box/crate; CBU, SKD, CKD.', icon: Truck},
            {title:'Container Stuffing & Securing',desc:'Load plans, lashing & choking, moisture control, edge protection, dunnage.', icon: Shield},
            {title:'Custom Engineering & Prototyping',desc:'CAD design, sampling, validations (burst/crush/edge), pilot runs.', icon: Wrench}].map((s,i)=> (
            <div key={i} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-50">{s.icon && <s.icon className="h-6 w-6"/>}</div>
              <div className="text-lg font-semibold">{s.title}</div>
              <p className="mt-1 text-sm text-gray-600">{s.desc}</p>
              <div className="mt-4 flex gap-2">
                <a href="/contact" className="text-sm font-semibold text-amber-800 hover:underline inline-flex items-center gap-1">Book a Site Survey <ArrowRight className="h-4 w-4"/></a>
                <a href="/resources" className="text-sm text-gray-600 hover:underline">Method Statement</a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="quality" title="Quality & Sustainability" subtitle="In‑house QA, continuous improvement, recyclable materials.">
        <div className="grid gap-6 md:grid-cols-3">
          {[{k:'QA System',v:'Raw material → In‑process → Final',icon:Shield},{k:'Client Satisfaction',v:'Training & improvement',icon:CheckCircle2},{k:'Sustainability',v:'Recyclable & yield‑optimized',icon:Recycle}].map((q,i)=> (
            <Stat key={i} k={q.k} v={q.v} icon={q.icon} />
          ))}
        </div>
        <a href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-gray-200 px-5 py-3 text-sm font-semibold hover:bg-gray-50">Ask for QA Checklist <ArrowRight className="h-4 w-4"/></a>
      </Section>

      <Footer />
    </div>
  )
}
