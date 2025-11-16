import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const CASES = [
  {
    title: 'Zero-Damage Export for 2W Shipments',
    sector: 'Automotive (SKD/CKD)',
    summary: 'Engineered lashing and crate-boxing method, improving container utilization by 12% and eliminating transit damage.',
    link: '#'
  },
  {
    title: 'Triple-Wall Protection for Industrial Gearboxes',
    sector: 'Industrial Machinery',
    summary: '9-ply custom corrugated with moisture barriers and edge protection; reduced breakage claims by 95%.',
    link: '#'
  },
  {
    title: 'Partitioned Boxes for Pharma Vials',
    sector: 'Pharmaceuticals',
    summary: 'Precision partitions to bottle OD/height; zero breakage in pilot followed by bulk rollout.',
    link: '#'
  },
]

export default function Page() {
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Case Studies</h1>
        <p className="mt-2 text-gray-600">A few examples of engineered packaging that delivered measurable results. Replace with your real projects and metrics.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {CASES.map((c, i) => (
            <article key={i} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="aspect-[4/3] w-full rounded-xl bg-gray-100" />
              <h2 className="mt-3 text-lg font-semibold">{c.title}</h2>
              <div className="text-xs text-gray-500">{c.sector}</div>
              <p className="mt-2 text-sm text-gray-700">{c.summary}</p>
              <Link href={c.link} className="mt-3 text-sm font-semibold text-amber-800 hover:underline">Learn more →</Link>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
