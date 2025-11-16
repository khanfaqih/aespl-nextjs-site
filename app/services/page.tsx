import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Services</h1>
        <div className="mt-4 text-gray-700">Vehicle export packaging (2W/3W/4W/Tractor), Container stuffing & securing, Custom engineering & prototyping.</div>
      </main>
      <Footer />
    </div>
  )
}
