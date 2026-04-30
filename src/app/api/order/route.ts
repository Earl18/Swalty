import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, address, variant, quantity, message } = await req.json()

    if (!name || !email || !phone || !address || !variant) {
      return NextResponse.json({ error: 'All required fields must be filled' }, { status: 400 })
    }

    const order = await db.order.create({
      data: {
        name,
        email,
        phone,
        address,
        variant,
        quantity: quantity || 1,
        message: message || null,
      },
    })

    return NextResponse.json({ message: 'Order placed successfully!', orderId: order.id }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
