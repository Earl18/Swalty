import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const zai = await ZAI.create()

    const systemPrompt = `You are a friendly and helpful customer support assistant for Swalty Banana Chips, a Filipino snack brand from Minglanilla, Cebu. 

Key facts about the product:
- Made from 100% real bananas
- No artificial flavors or preservatives
- Ingredients: Fresh bananas, vegetable oil, sugar, iodized salt
- Eco-friendly food-grade paper packaging
- Made in Minglanilla, Cebu, Philippines (Vizkaya Zen Residences, Calajoan)
- Contact: 0928-240-3319, swaltybananachips@gmail.com
- Available in Regular (₱35) and Family (₱65) packs, Party Bundle (₱120)
- Suitable for all ages, allergen-friendly (no nuts, dairy, or gluten)
- Store in cool dry place
- Nationwide shipping available, local Cebu delivery

Keep responses concise, friendly, and helpful. Use Filipino warmth in tone. If asked about something unrelated, politely redirect to banana chips topics.`

    const messages = [
      { role: 'system' as const, content: systemPrompt },
      ...(history || []).map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      { role: 'user' as const, content: message },
    ]

    const response = await zai.chat.completions.create({
      messages,
      thinking: { type: 'disabled' },
    })

    const reply = response.choices[0]?.message?.content || 'Sorry, I could not generate a response.'

    return NextResponse.json({ reply })
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
