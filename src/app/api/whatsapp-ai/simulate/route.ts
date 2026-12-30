import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  ChatTurn,
  generateWhatsAppAiReply,
  resolveStoreForWhatsApp,
} from '@/lib/ai/whatsapp-agent'

/**
 * POST /api/whatsapp-ai/simulate
 * Authenticated dashboard simulator so merchants can test Malayalam, Manglish, and English
 * WhatsApp replies against their LIVE Supabase product catalog before linking Meta/Twilio.
 */
export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const message = String(body?.message || '').trim()
    const history: ChatTurn[] = Array.isArray(body?.history) ? body.history.slice(-6) : []

    if (!message) {
      return NextResponse.json({ error: 'Please enter a test message.' }, { status: 400 })
    }

    const store = await resolveStoreForWhatsApp({ userId: user.id })
    if (!store) {
      return NextResponse.json({ error: 'Store profile not found.' }, { status: 404 })
    }

    // Optional live override from unsaved form fields during simulation
    if (body?.tone && ['friendly', 'luxury', 'concise'].includes(body.tone)) {
      store.aiConfig.tone = body.tone
    }
    if (typeof body?.customInstructions === 'string') {
      store.aiConfig.customInstructions = body.customInstructions
    }
    if (typeof body?.businessHoursNote === 'string') {
      store.aiConfig.businessHoursNote = body.businessHoursNote
    }

    const result = await generateWhatsAppAiReply({
      store,
      incomingMessage: message,
      history,
      logEnquiry: false,
    })

    return NextResponse.json({
      reply: result.reply,
      productsScanned: result.productsScanned,
      storeName: store.storeName,
    })
  } catch (err: any) {
    console.error('[WhatsApp AI Simulate Error]:', err)
    return NextResponse.json(
      { error: err.message || 'Failed to generate AI reply' },
      { status: 500 }
    )
  }
}
