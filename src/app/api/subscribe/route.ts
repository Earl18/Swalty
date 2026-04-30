import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
    }

    const existing = await db.subscriber.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ message: 'Already subscribed!' }, { status: 200 })
    }

    await db.subscriber.create({ data: { email } })
    return NextResponse.json({ message: 'Subscribed successfully!' }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
