import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const zai = await ZAI.create()

    const systemPrompt = `You are a friendly and helpful customer support assistant for Swalty Banana Chips, a Filipino snack brand from Cebu City. 

Key facts about the product:
- Made from 100% real bananas
- No artificial flavors or preservatives
- Ingredients: Fresh bananas, vegetable oil, sugar, iodized salt
- Eco-friendly food-grade paper packaging
- Located at University of Cebu South Campus, New Building, 9th Floor, Room 901, Cebu City
- Walk-in only — no online orders or delivery
- Contact: 0928-240-3319, swaltybananachips@gmail.com
- Available in 120g packs: 1 pack ₱35, 3 packs ₱100, 6 packs ₱190
- Two flavors: Salty and Sweet
- Suitable for all ages, allergen-friendly (no nuts, dairy, or gluten)
- Store in cool dry place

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
