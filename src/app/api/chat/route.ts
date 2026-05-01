import { NextRequest, NextResponse } from 'next/server'

const FAQ_RESPONSES: Array<{ keywords: string[]; reply: string }> = [
  {
    keywords: ['price', 'prices', 'cost', 'how much', 'magkano'],
    reply:
      'Swalty Banana Chips come in 120g packs: 1 pack is P35, 3 packs are P100, and 6 packs are P190.',
  },
  {
    keywords: ['flavor', 'flavors', 'sweet', 'salty', 'taste'],
    reply:
      'We have 2 flavors: Salty and Sweet. Salty is the classic savory crunch, while Sweet has a caramelized banana sweetness.',
  },
  {
    keywords: ['ingredient', 'ingredients', 'made of', 'what is it made of'],
    reply:
      'Swalty Banana Chips are made with fresh bananas, vegetable oil, sugar, and iodized salt. No artificial flavors or preservatives.',
  },
  {
    keywords: ['preservative', 'preservatives', 'artificial', 'natural'],
    reply:
      'Swalty is made from 100% real bananas with no artificial flavors or preservatives. Simple, natural, and crispy.',
  },
  {
    keywords: ['where', 'location', 'address', 'store', 'buy', 'visit'],
    reply:
      'You can visit Swalty at University of Cebu South Campus, New Building, 9th Floor, Room 901, Cebu City.',
  },
  {
    keywords: ['delivery', 'ship', 'shipping', 'online order', 'walk in', 'walk-in'],
    reply:
      'Swalty is walk-in only for now. No online ordering or delivery yet, so just drop by and grab yours fresh.',
  },
  {
    keywords: ['contact', 'phone', 'number', 'email', 'call', 'text'],
    reply:
      'You can contact Swalty at 0928-240-3319 or email swaltybananachips@gmail.com.',
  },
  {
    keywords: ['open', 'hours', 'available', 'daily'],
    reply:
      'Swalty is listed as open daily at UC South Campus. You can visit the store section for the location details.',
  },
  {
    keywords: ['allergy', 'allergen', 'gluten', 'dairy', 'nuts', 'kids', 'children'],
    reply:
      'Swalty is suitable for all ages and is friendly for people avoiding nuts, dairy, and gluten.',
  },
  {
    keywords: ['packaging', 'eco', 'eco-friendly'],
    reply:
      'Swalty uses eco-friendly food-grade paper packaging that is safe and designed with sustainability in mind.',
  },
]

function normalizeText(value: string) {
  return value.toLowerCase().replace(/\s+/g, ' ').trim()
}

function buildFallbackReply(message: string) {
  const normalized = normalizeText(message)

  for (const entry of FAQ_RESPONSES) {
    if (entry.keywords.some((keyword) => normalized.includes(keyword))) {
      return entry.reply
    }
  }

  return 'I can help with prices, flavors, ingredients, store location, contact details, and walk-in availability. Ask me anything about Swalty Banana Chips.'
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const reply = buildFallbackReply(message)

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('POST /api/chat failed', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
