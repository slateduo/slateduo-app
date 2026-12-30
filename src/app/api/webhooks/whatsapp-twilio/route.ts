import { NextRequest, NextResponse } from 'next/server'
import { generateWhatsAppAiReply, resolveStoreForWhatsApp } from '@/lib/ai/whatsapp-agent'

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function twimlMessage(message: string): NextResponse {
  const xml = `<?xml version="1.0" encoding="UTF-8"?><Response><Message>${escapeXml(message)}</Message></Response>`
  return new NextResponse(xml, {
    status: 200,
    headers: { 'Content-Type': 'text/xml; charset=utf-8' },
  })
}

/**
 * GET /api/webhooks/whatsapp-twilio
 * Quick health check for testing webhook reachability.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const storeSlug = searchParams.get('store') || undefined
  const store = await resolveStoreForWhatsApp({ shopSlug: storeSlug })

  return NextResponse.json({
    ok: true,
    channel: 'twilio-whatsapp-sandbox',
    matchedStore: store ? { name: store.storeName, slug: store.shopSlug, aiEnabled: store.aiConfig.enabled } : null,
  })
}

/**
 * POST /api/webhooks/whatsapp-twilio
 * Official Twilio WhatsApp Sandbox webhook.
 * Configure in Twilio Console -> Messaging -> WhatsApp Sandbox Settings -> "When a message comes in":
 *   https://www.slateduo.com/api/webhooks/whatsapp-twilio?store=<your-shop-slug>
 */
export async function POST(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const storeSlug = searchParams.get('store') || undefined

    const formData = await req.formData()
    const bodyText = String(formData.get('Body') || '').trim()
    const fromRaw = String(formData.get('From') || '').replace(/^whatsapp:/i, '')
    const profileName = String(formData.get('ProfileName') || 'WhatsApp Buyer')

    if (!bodyText) {
      return twimlMessage('Hi! Please type your product question in Malayalam, Manglish, or English.')
    }

    const store = await resolveStoreForWhatsApp({ shopSlug: storeSlug })
    if (!store) {
      return twimlMessage(
        'Store not configured yet. Please open Slateduo -> Settings -> WhatsApp AI and enable Autopilot AI for your store.'
      )
    }

    if (!store.aiConfig.enabled) {
      return twimlMessage(
        `Thanks for messaging ${store.storeName}! Browse our live catalog and place your order directly here: ${store.storeBaseUrl}`
      )
    }

    const { reply } = await generateWhatsAppAiReply({
      store,
      incomingMessage: bodyText,
      customerName: profileName,
      customerPhone: fromRaw,
      logEnquiry: true,
    })

    return twimlMessage(reply)
  } catch (err: any) {
    console.error('[Twilio WA Webhook Error]:', err?.message || err)
    return twimlMessage(
      'Sorry, we had a brief hiccup checking our live catalog. Please message again in a moment!'
    )
  }
}
