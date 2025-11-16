# AESPL Website (Next.js + Tailwind)

A production-ready marketing site for Aspire Ecopro Solutions Pvt. Ltd. (AESPL).

## Stack
- Next.js (App Router, TypeScript)
- TailwindCSS
- lucide-react icons
- Optional: Nodemailer for contact form email

## Quick Start
```bash
pnpm install # or npm/yarn
pnpm dev     # http://localhost:3000
```

## Contact Form Email (optional)
Set these environment variables to enable email via Nodemailer:
```
SMTP_HOST=your.smtp.host
SMTP_PORT=587
SMTP_USER=your_user
SMTP_PASS=your_pass
TO_EMAIL=recipient@example.com
```

## Routes
- `/` Home (hero, products, services, quality)
- `/about`, `/products`, `/services`, `/facilities`, `/quality`, `/industries`, `/resources`, `/contact`
- API: `POST /api/contact`

## Resources
- Company Profile PDF at `/resources/aespl-company-profile.pdf`
- Vehicle export packing PDF at `/resources/vehicle-export-packing.pdf` (placeholder from your upload)

## Customization
- Edit copy in `app/**/page.tsx`
- Navigation in `components/Nav.tsx`
- Footer in `components/Footer.tsx`
- Styles in `app/globals.css` and Tailwind config


### New
- `/gallery` with lightbox
- `/case-studies` starter cards
- `/spec-sheet` CSV generator + print preview
- SEO: JSON-LD (Organization, LocalBusiness), Open Graph metadata
- `/sitemap.xml` and `/robots.txt` provided by App Router
- WhatsApp floating button (site-wide)

Env (optional):
```
CRM_WEBHOOK_URL=https://your-webhook-endpoint
```
