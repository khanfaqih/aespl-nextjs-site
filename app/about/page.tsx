import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">About</h1>
        <div className="mt-4 text-gray-700">Legacy since 1982. Mission: quality-driven & reliable. Vision: 100% customer satisfaction. Strengths: Innovation, Ethics, Teamwork. Leadership: Saeed Ahmed Khan, Faqihuddin Khan, Gufran Gazdhar.</div>
      </main>
      <Footer />
    </div>
  )
}
