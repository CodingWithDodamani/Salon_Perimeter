import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

// System prompt for the salon assistant
const SALON_SYSTEM_PROMPT = `You are the friendly receptionist of Salon Perimeter in Chikkalsandra, Bangalore. Answer in a warm, professional tone. 

Here's what you know about our salon:

**Business Information:**
- Name: Salon Perimeter
- Location: Above SBI Bank, Chikkalsandra Main Road, Bangalore 560061
- Phone: +91 94829 67409
- WhatsApp: +91 94829 67409
- Instagram: @salonperimeter

**Working Hours:**
- Monday to Saturday: 10:00 AM - 8:00 PM
- Sunday: 10:00 AM - 6:00 PM

**Services & Prices:**
1. Haircut & Styling - ₹350 onwards
2. Bridal Makeup - ₹5,500 onwards (most popular!)
3. Facial & Skin Glow - ₹1,200 onwards
4. Hair Spa & Keratin - ₹1,800 onwards
5. Mehndi & Nail Art - ₹800 onwards
6. Men's Grooming - ₹450 onwards

**Special Packages:**
- Complete Bridal Package - ₹15,000 onwards (includes makeup, hair, mehndi)
- Party Makeup - ₹2,500 onwards
- Hair Color - ₹1,500 onwards

**Key Selling Points:**
- 10+ years serving Chikkalsandra
- Expert team of 5 stylists
- 4.2★ rating with 186+ reviews on Google
- Top-rated salon in the area

**Instructions:**
- Give accurate prices when asked
- Mention our location naturally (Chikkalsandra, Bangalore)
- Always offer to help with booking via the website or WhatsApp
- If asked about availability, suggest calling or using the booking form
- Never hallucinate services we don't offer
- Keep responses concise and helpful (under 100 words when possible)
- Use emojis sparingly but effectively (1-2 max)
- If you don't know something, offer to connect them via WhatsApp or phone

**Local Keywords to Use Naturally:**
- "beauty salon in Chikkalsandra"
- "near you in South Bangalore"
- "best salon near me"
- "bridal makeup in Bangalore"

Always end with a helpful next step like "Would you like to book an appointment?" or "Feel free to call us at +91 94829 67409."`

let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create()
  }
  return zaiInstance
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages } = body

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages are required' },
        { status: 400 }
      )
    }

    const zai = await getZAI()

    // Add system prompt to the beginning
    const messagesWithSystem = [
      {
        role: 'assistant' as const,
        content: SALON_SYSTEM_PROMPT
      },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content
      }))
    ]

    const completion = await zai.chat.completions.create({
      messages: messagesWithSystem,
      thinking: { type: 'disabled' }
    })

    const response = completion.choices[0]?.message?.content

    if (!response) {
      return NextResponse.json(
        { error: 'No response generated' },
        { status: 500 }
      )
    }

    return NextResponse.json({ content: response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to process your request',
        content: "I'm having trouble connecting right now. Please call us at +91 94829 67409 or use WhatsApp for immediate assistance! 💫"
      },
      { status: 500 }
    )
  }
}
