import { NextRequest, NextResponse } from 'next/server'

type HistoryMessage = {
  role: 'assistant' | 'user'
  content: string
}

type OpenAIResponse = {
  error?: {
    message?: string
  }
  output?: Array<{
    type?: string
    content?: Array<{
      type?: string
      text?: string
    }>
  }>
}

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

const SYSTEM_PROMPT = `You are Swalty's customer support assistant for Swalty Banana Chips.

Use a warm, friendly, concise tone.

Facts you should follow:
- Swalty Banana Chips are made from 100% real bananas.
- No artificial flavors or preservatives.
- Ingredients: fresh bananas, vegetable oil, sugar, iodized salt.
- Two flavors: Salty and Sweet.
- Available in 120g packs:
  - 1 pack: P35
  - 3 packs: P100
  - 6 packs: P190
- Walk-in only. No online orders or delivery.
- Location: University of Cebu South Campus, New Building, 9th Floor, Room 901, Cebu City.
- Contact number: 0928-240-3319
- Email: swaltybananachips@gmail.com
- Suitable for all ages.
- Eco-friendly food-grade paper packaging.

If a question is unrelated, politely redirect back to Swalty Banana Chips.`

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

function extractReply(payload: OpenAIResponse) {
  const textParts =
    payload.output
      ?.flatMap((item) => item.content ?? [])
      .filter((item) => item.type === 'output_text' && typeof item.text === 'string')
      .map((item) => item.text?.trim())
      .filter(Boolean) ?? []

  return textParts.join('\n').trim()
}

async function generateOpenAIReply(message: string, history: HistoryMessage[]) {
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    return {
      reply: buildFallbackReply(message),
      mode: 'fallback' as const,
    }
  }

  const model = process.env.OPENAI_MODEL || 'gpt-5.4-mini'

  const input = [
    ...history.map((item) => ({
      role: item.role,
      content: [{ type: 'input_text', text: item.content }],
    })),
    {
      role: 'user' as const,
      content: [{ type: 'input_text', text: message }],
    },
  ]

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      instructions: SYSTEM_PROMPT,
      input,
      text: {
        format: {
          type: 'text',
        },
      },
    }),
  })

  const payload = (await response.json()) as OpenAIResponse

  if (!response.ok) {
    throw new Error(payload.error?.message || 'OpenAI request failed')
  }

  const reply = extractReply(payload)

  if (!reply) {
    throw new Error('OpenAI returned an empty reply')
  }

  return {
    reply,
    mode: 'openai' as const,
  }
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = (await req.json()) as {
      history?: HistoryMessage[]
      message?: string
    }

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const safeHistory = (history ?? [])
      .filter(
        (item): item is HistoryMessage =>
          !!item &&
          (item.role === 'user' || item.role === 'assistant') &&
          typeof item.content === 'string',
      )
      .slice(-6)

    const result = await generateOpenAIReply(message, safeHistory)

    return NextResponse.json(result)
  } catch (error) {
    console.error('POST /api/chat failed', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
