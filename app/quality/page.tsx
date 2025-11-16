import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Quality</h1>
        <div className="mt-4 text-gray-700">In-house QA across raw material, in-process, final inspection. Continuous improvement. Recyclable, eco-conscious materials.</div>
      </main>
      <Footer />
    </div>
  )
}
