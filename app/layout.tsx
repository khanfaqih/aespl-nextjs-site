import './globals.css'
import type { Metadata } from 'next'
import { JSONLD } from '@/components/SEO'

export const metadata: Metadata = {
  title: {
    default: 'AESPL | Premium Corrugated & Wooden Packaging',
    template: '%s | AESPL'
  },
  description: 'Customized corrugated boxes, wooden packaging, vehicle export packing and container stuffing. Since 1982.',
  metadataBase: new URL('https://www.aspireecopro.com'),
  openGraph: {
    title: 'AESPL | Premium Corrugated & Wooden Packaging',
    description: 'Corrugated & wooden packaging, export packing, container stuffing. Since 1982.',
    url: 'https://www.aspireecopro.com',
    siteName: 'AESPL',
    locale: 'en_IN',
    type: 'website',
  },
  alternates: {
    canonical: '/',
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">{children}
      <a className="whatsapp-fab inline-flex items-center justify-center rounded-full bg-green-500 p-4 text-white shadow-lg" href="https://wa.me/919920630284" aria-label="Chat on WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-6 w-6 fill-white"><path d="M19.11 17.28c-.3-.15-1.73-.86-2-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.95 1.16-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.92-2.2-.24-.57-.48-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.14 4.53.72.31 1.28.49 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.73-.71 1.98-1.4.24-.68.24-1.26.17-1.39-.07-.13-.27-.2-.57-.35zM26.6 5.4C23.8 2.6 20.1 1 16.1 1 8.3 1 1.9 7.4 1.9 15.2c0 2.4.6 4.8 1.8 6.9L1 31l9.1-2.4c2 .9 4.2 1.4 6.4 1.4 7.8 0 14.2-6.3 14.2-14.1 0-3.8-1.5-7.5-4.3-10.5zm-10.5 23c-2.1 0-4.1-.5-5.9-1.4l-.4-.2-5.4 1.4 1.4-5.3-.2-.4c-1.1-1.9-1.7-4-1.7-6.2C4 8.8 9.5 3.4 16 3.4c3 0 5.8 1.2 7.9 3.3 2.1 2.1 3.3 5 3.3 8 0 6.2-5.1 11.3-11.3 11.3z"/></svg>
      </a>
    
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Aspire Ecopro Solutions Pvt. Ltd. (AESPL)",
        "url": "https://www.aspireecopro.com",
        "logo": "https://www.aspireecopro.com/logo.png",
        "contactPoint": [{
          "@type": "ContactPoint",
          "telephone": "+91-99206-30284",
          "contactType": "sales",
          "areaServed": "IN"
        }]
      }} />
      <JSONLD data={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "AESPL",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Gala No. 12, Patel Dairy Farm Compound, Jabarpada Road, Nalasopara Phata",
          "addressLocality": "Vasai East",
          "addressRegion": "Maharashtra",
          "postalCode": "401208",
          "addressCountry": "IN"
        },
        "telephone": "+91-99206-30284"
      }} />
    </body>
    
    
    </html>
  )
}
