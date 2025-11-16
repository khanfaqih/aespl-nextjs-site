import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, company, city, interest, message } = await req.json()

    if (!name || !email || !phone) {
      return NextResponse.json({ ok: false, error: 'Name, email and phone are required.' }, { status: 400 })
    }

    const text = `New Inquiry:
Name: ${name}
Email: ${email}
Phone: ${phone}
Company: ${company || '-'}
City: ${city || '-'}
Interest: ${interest || '-'}
Message: ${message || '-'}
`

    // If SMTP env vars are set, send an email. Otherwise, just log.

    // Optional CRM webhook
    const { CRM_WEBHOOK_URL } = process.env as Record<string, string | undefined>
    if (CRM_WEBHOOK_URL) {
      try {
        await fetch(CRM_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ source: 'aespl-site', name, email, phone, company, city, interest, message, ts: new Date().toISOString() })
        })
      } catch (e) {
        console.warn('CRM webhook failed')
      }
    }
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, TO_EMAIL } = process.env as Record<string, string | undefined>

    if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS && TO_EMAIL) {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: parseInt(SMTP_PORT, 10),
        secure: parseInt(SMTP_PORT, 10) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS }
      })
      await transporter.sendMail({
        from: `AESPL Website <${SMTP_USER}>`,
        to: TO_EMAIL,
        subject: `New Inquiry from ${name}`,
        text,
      })
      return NextResponse.json({ ok: true })
    } else {
      console.log(text)
      return NextResponse.json({ ok: true, note: 'Email not configured; logged to server.' })
    }
  } catch (err: any) {
    console.error(err)
    return NextResponse.json({ ok: false, error: 'Failed to process request.' }, { status: 500 })
  }
}
