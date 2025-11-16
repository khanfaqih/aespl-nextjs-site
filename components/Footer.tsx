import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="text-lg font-bold">AESPL</div>
          <p className="mt-2 text-sm text-gray-600">Packaging That Delivers—Beyond the Box.</p>
          <div className="mt-4 flex gap-2 text-xs text-gray-500">
            <span className="rounded-full bg-gray-50 px-2 py-1">Organization</span>
            <span className="rounded-full bg-gray-50 px-2 py-1">Product</span>
            <span className="rounded-full bg-gray-50 px-2 py-1">Service</span>
            <span className="rounded-full bg-gray-50 px-2 py-1">LocalBusiness</span>
          </div>
        </div>
        <div>
          <div className="font-semibold">Company</div>
          <ul className="mt-2 space-y-1 text-sm text-gray-600">
            {['About','Products','Services','Facilities','Quality','Industries','Resources','Contact'].map((x,i)=> (
              <li key={i}><a href={`/${x.toLowerCase()}`} className="hover:underline">{x}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold">Contact</div>
          <ul className="mt-2 space-y-1 text-sm text-gray-600">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4"/> +91 99206 30284</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4"/> sales@aspireecopro.com</li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5"/> Vasai East (Palghar), Tarapur, Wagholi (Pune)</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Compliance</div>
          <p className="mt-2 text-sm text-gray-600">Timber pest‑control; fumigation/heat‑treatment on request.</p>
          <p className="mt-6 text-xs text-gray-500">© Aspire Ecopro Solutions Pvt. Ltd.</p>
        </div>
      </div>
    </footer>
  )
}
