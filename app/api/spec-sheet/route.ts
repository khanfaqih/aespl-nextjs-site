import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(()=>null)
  if (!body) return new NextResponse('Bad Request', { status: 400 })

  const fields = ['product','length_mm','width_mm','height_mm','flute','gsm','bf','print_colors','quantity','notes']
  const header = fields.join(',') + '\n'
  const row = fields.map(k => (body[k] ?? '').toString().replace(/,/g,';')).join(',') + '\n'
  const csv = header + row

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="aespl-spec.csv"'
    }
  })
}
