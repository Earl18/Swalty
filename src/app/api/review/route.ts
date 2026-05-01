import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { name, location, rating, text } = await req.json()

    if (!name || !location || !rating || !text) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 })
    }

    const review = await db.review.create({
      data: {
        name,
        location,
        rating,
        text,
      },
    })

    return NextResponse.json({ message: 'Review submitted successfully!', reviewId: review.id }, { status: 201 })
  } catch (error) {
    console.error('POST /api/review failed', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const reviews = await db.review.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
    return NextResponse.json({ reviews })
  } catch (error) {
    console.error('GET /api/review failed', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
