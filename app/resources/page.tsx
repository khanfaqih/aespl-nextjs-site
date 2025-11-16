import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Resources</h1>
        <div className="mt-4 text-gray-700">Download company profile and request spec sheets. See PDFs in /resources.</div>
      </main>
      <Footer />
    </div>
  )
}
