import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Products</h1>
        <div className="mt-4 text-gray-700">Brown / Printed / Partitioned / White Corrugated; Triple‑Wall up to 9‑ply; Wooden boxes, crates, pallets, plywood.</div>
      </main>
      <Footer />
    </div>
  )
}
