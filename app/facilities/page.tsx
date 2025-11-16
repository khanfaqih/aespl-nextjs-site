import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Facilities</h1>
        <div className="mt-4 text-gray-700">C, N & E‑flute lines; fingerless steam-heated corrugators; PLC cutters; high-speed stitching; wooden plant with heat treatment.</div>
      </main>
      <Footer />
    </div>
  )
}
