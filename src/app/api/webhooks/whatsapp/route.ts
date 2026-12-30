import { NextRequest, NextResponse } from 'next/server'
import {
  generateWhatsAppAiReply,
  resolveStoreForWhatsApp,
  sendMetaWhatsAppReply,
} from '@/lib/ai/whatsapp-agent'

/**
 * GET /api/webhooks/whatsapp
 * Official Meta WhatsApp Cloud API webhook verification handshake.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const mode = searchParams.get('hub.mode')
  const token = searchParams.get('hub.verify_token')
  const challenge = searchParams.get('hub.challenge')

  const expectedToken = (process.env.WHATSAPP_VERIFY_TOKEN || 'slateduo_wa_verify_2026').trim()

  if (mode === 'subscribe' && token === expectedToken && challenge) {
    return new NextResponse(challenge, {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    })
  }

  return NextResponse.json({ error: 'Webhook verification failed' }, { status: 403 })
}

/**
 * POST /api/webhooks/whatsapp
 * Multi-tenant Official Meta WhatsApp Cloud API incoming message handler.
 * Routes by metadata.phone_number_id -> Seller's live Supabase catalog -> Gemini Malayalam/Manglish/English AI -> Meta reply.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    if (body?.object !== 'whatsapp_business_account') {
      return NextResponse.json({ status: 'ignored' }, { status: 200 })
    }

    const entries = Array.isArray(body.entry) ? body.entry : []

    for (const entry of entries) {
      const changes = Array.isArray(entry?.changes) ? entry.changes : []

      for (const change of changes) {
        const value = change?.value
        const phoneNumberId = value?.metadata?.phone_number_id as string | undefined
        const messages = Array.isArray(value?.messages) ? value.messages : []
        const contacts = Array.isArray(value?.contacts) ? value.contacts : []

        if (!phoneNumberId || messages.length === 0) continue

        const store = await resolveStoreForWhatsApp({ phoneNumberId })
        if (!store || !store.aiConfig.enabled) {
          console.log(`[Meta WA Webhook] Store not found or AI disabled for phoneNumberId=${phoneNumberId}`)
          continue
        }

        const accessToken =
          store.aiConfig.decryptedAccessToken || process.env.META_WHATSAPP_ACCESS_TOKEN?.trim() || null
        if (!accessToken) {
          console.warn(`[Meta WA Webhook] Missing access token for store ${store.shopSlug}`)
          continue
        }

        for (const msg of messages) {
          const fromPhone = msg?.from as string | undefined
          if (!fromPhone) continue

          // Extract text from text or interactive button messages
          const incomingText =
            msg?.type === 'text'
              ? msg?.text?.body
              : msg?.type === 'interactive'
              ? msg?.interactive?.button_reply?.title || msg?.interactive?.list_reply?.title
              : msg?.type === 'button'
              ? msg?.button?.text
              : null

          if (!incomingText || !String(incomingText).trim()) {
            // Friendly fallback for media/voice notes until audio download is attached
            await sendMetaWhatsAppReply({
              phoneNumberId,
              accessToken,
              toPhone: fromPhone,
              text: `Hi! Thanks for messaging ${store.storeName}. Please send your product enquiry as a text message (Malayalam, Manglish, or English) or browse our live catalog here: ${store.storeBaseUrl}`,
            })
            continue
          }

          const contactName =
            contacts.find((c: any) => c?.wa_id === fromPhone)?.profile?.name || 'WhatsApp Buyer'

          try {
            const { reply } = await generateWhatsAppAiReply({
              store,
              incomingMessage: String(incomingText).trim(),
              customerName: contactName,
              customerPhone: fromPhone,
              logEnquiry: true,
            })

            await sendMetaWhatsAppReply({
              phoneNumberId,
              accessToken,
              toPhone: fromPhone,
              text: reply,
            })
          } catch (aiErr: any) {
            console.error('[Meta WA AI Error]:', aiErr?.message || aiErr)
          }
        }
      }
    }

    // Always return 200 to Meta so webhook retries do not pile up
    return NextResponse.json({ status: 'ok' }, { status: 200 })
  } catch (err: any) {
    console.error('[Meta WA Webhook Parse Error]:', err)
    return NextResponse.json({ error: 'Invalid payload' }, { status: 200 })
  }
}
