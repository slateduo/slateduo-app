import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { encryptString } from '@/lib/security/encryption'
import { canonicalPath } from '@/lib/site'
import { fetchStoreLiveCatalog, resolveStoreForWhatsApp } from '@/lib/ai/whatsapp-agent'

export async function GET() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const store = await resolveStoreForWhatsApp({ userId: user.id })
    if (!store) {
      return NextResponse.json({ error: 'Store profile not found' }, { status: 404 })
    }

    const products = await fetchStoreLiveCatalog(user.id)
    const verifyToken = (process.env.WHATSAPP_VERIFY_TOKEN || 'slateduo_wa_verify_2026').trim()

    return NextResponse.json({
      storeName: store.storeName,
      shopSlug: store.shopSlug,
      storeUrl: store.storeBaseUrl,
      catalogCount: products.length,
      inStockCount: products.filter(
        (p) => p.stock_status !== 'out_of_stock' && (p.stock_quantity === null || p.stock_quantity > 0)
      ).length,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      settings: {
        enabled: store.aiConfig.enabled,
        tone: store.aiConfig.tone,
        customInstructions: store.aiConfig.customInstructions,
        businessHoursNote: store.aiConfig.businessHoursNote,
        phoneNumberId: store.aiConfig.phoneNumberId,
        hasAccessToken: store.aiConfig.hasAccessToken,
      },
      webhooks: {
        metaCallbackUrl: canonicalPath('/api/webhooks/whatsapp'),
        metaVerifyToken: verifyToken,
        twilioSandboxUrl: `${canonicalPath('/api/webhooks/whatsapp-twilio')}?store=${encodeURIComponent(store.shopSlug)}`,
      },
    })
  } catch (err: any) {
    console.error('[WhatsApp AI Settings GET Error]:', err)
    return NextResponse.json({ error: err.message || 'Failed to load settings' }, { status: 500 })
  }
}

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
    const {
      enabled,
      tone,
      customInstructions,
      businessHoursNote,
      phoneNumberId,
      accessToken,
      clearAccessToken,
    } = body

    const { data: profile, error: fetchErr } = await supabase
      .from('profiles')
      .select('shop_theme')
      .eq('id', user.id)
      .single()

    if (fetchErr) {
      return NextResponse.json({ error: fetchErr.message }, { status: 500 })
    }

    const existingTheme = ((profile?.shop_theme || {}) as Record<string, any>)
    const updatedTheme: Record<string, any> = {
      ...existingTheme,
      whatsappAiEnabled: Boolean(enabled),
      whatsappAiTone: ['friendly', 'luxury', 'concise'].includes(tone) ? tone : 'friendly',
      whatsappAiInstructions: typeof customInstructions === 'string' ? customInstructions.slice(0, 1000) : '',
      whatsappAiBusinessHours: typeof businessHoursNote === 'string' ? businessHoursNote.slice(0, 200) : '',
      whatsappPhoneNumberId: typeof phoneNumberId === 'string' ? phoneNumberId.trim() : '',
    }

    if (clearAccessToken) {
      delete updatedTheme.whatsappAccessTokenEncrypted
    } else if (typeof accessToken === 'string' && accessToken.trim().length > 10) {
      updatedTheme.whatsappAccessTokenEncrypted = encryptString(accessToken.trim())
    }

    const { error: updateErr } = await supabase
      .from('profiles')
      .update({
        shop_theme: updatedTheme,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      hasAccessToken: Boolean(updatedTheme.whatsappAccessTokenEncrypted),
    })
  } catch (err: any) {
    console.error('[WhatsApp AI Settings POST Error]:', err)
    return NextResponse.json({ error: err.message || 'Failed to save settings' }, { status: 500 })
  }
}
