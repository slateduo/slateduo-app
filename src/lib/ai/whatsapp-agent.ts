import { createAdminClient } from '@/lib/supabase/admin'
import { decryptString } from '@/lib/security/encryption'
import { canonicalPath } from '@/lib/site'

export type WhatsAppAiTone = 'friendly' | 'luxury' | 'concise'

export interface StoreWhatsAppAiConfig {
  enabled: boolean
  tone: WhatsAppAiTone
  customInstructions: string
  phoneNumberId: string
  hasAccessToken: boolean
  decryptedAccessToken: string | null
  businessHoursNote: string
}

export interface ResolvedWhatsAppStore {
  userId: string
  shopSlug: string
  storeName: string
  customDomain: string | null
  customDomainStatus: string | null
  whatsappNumber: string | null
  upiId: string | null
  razorpayEnabled: boolean
  codEnabled: boolean
  shippingNote: string
  storeBaseUrl: string
  aiConfig: StoreWhatsAppAiConfig
}

export interface LiveCatalogProduct {
  id: string
  name: string
  category: string | null
  selling_price: number
  compare_at_price: number | null
  stock_status: string | null
  stock_quantity: number | null
  description: string | null
}

export interface ChatTurn {
  role: 'user' | 'assistant'
  text: string
}

function extractAiConfig(shopTheme: Record<string, any> | null | undefined): StoreWhatsAppAiConfig {
  const raw = (shopTheme || {}) as Record<string, any>
  const encToken = typeof raw.whatsappAccessTokenEncrypted === 'string' ? raw.whatsappAccessTokenEncrypted : ''
  let decryptedAccessToken: string | null = null
  if (encToken) {
    try {
      decryptedAccessToken = decryptString(encToken) || null
    } catch {
      decryptedAccessToken = null
    }
  }

  return {
    enabled: Boolean(raw.whatsappAiEnabled),
    tone: (['friendly', 'luxury', 'concise'].includes(raw.whatsappAiTone)
      ? raw.whatsappAiTone
      : 'friendly') as WhatsAppAiTone,
    customInstructions: typeof raw.whatsappAiInstructions === 'string' ? raw.whatsappAiInstructions : '',
    phoneNumberId: typeof raw.whatsappPhoneNumberId === 'string' ? raw.whatsappPhoneNumberId.trim() : '',
    hasAccessToken: Boolean(encToken),
    decryptedAccessToken,
    businessHoursNote: typeof raw.whatsappAiBusinessHours === 'string' ? raw.whatsappAiBusinessHours : '',
  }
}

function buildStoreFromProfile(profile: any): ResolvedWhatsAppStore {
  const theme = (profile.shop_theme || {}) as Record<string, any>
  const shopSlug = profile.shop_slug || ''
  const useCustomDomain =
    Boolean(profile.custom_domain) && profile.custom_domain_status === 'active'
  const storeBaseUrl = useCustomDomain
    ? `https://${profile.custom_domain}`
    : canonicalPath(`/store/${shopSlug}`)

  const shippingType = theme.shippingType || 'free'
  const flatFee = Number(theme.flatShippingFee) || 0
  const freeThreshold = Number(theme.freeShippingThreshold) || 0
  let shippingNote = 'Free shipping across India'
  if (shippingType === 'flat' && flatFee > 0) {
    shippingNote = `Flat shipping fee ₹${flatFee}`
  } else if (shippingType === 'threshold' && freeThreshold > 0) {
    shippingNote = `Free shipping above ₹${freeThreshold}, otherwise ₹${flatFee}`
  }

  return {
    userId: profile.id,
    shopSlug,
    storeName: profile.business_name || profile.shop_name || 'Our Store',
    customDomain: profile.custom_domain || null,
    customDomainStatus: profile.custom_domain_status || null,
    whatsappNumber: profile.whatsapp_number || null,
    upiId: profile.upi_id || null,
    razorpayEnabled: Boolean(theme.razorpayKeyId && theme.razorpayKeySecret && theme.enableRazorpay !== false),
    codEnabled: theme.enableCod !== false,
    shippingNote,
    storeBaseUrl,
    aiConfig: extractAiConfig(theme),
  }
}

/**
 * Resolve a Slateduo merchant store by Meta Phone Number ID, shopSlug, or authenticated userId.
 */
export async function resolveStoreForWhatsApp(lookup: {
  phoneNumberId?: string
  shopSlug?: string
  userId?: string
}): Promise<ResolvedWhatsAppStore | null> {
  const supabase = await createAdminClient()
  const columns =
    'id, shop_slug, shop_name, business_name, custom_domain, custom_domain_status, whatsapp_number, upi_id, shop_theme'

  if (lookup.userId) {
    const { data } = await supabase.from('profiles').select(columns).eq('id', lookup.userId).maybeSingle()
    return data ? buildStoreFromProfile(data) : null
  }

  if (lookup.shopSlug) {
    const cleanSlug = lookup.shopSlug.trim().toLowerCase()
    const { data } = await supabase.from('profiles').select(columns).eq('shop_slug', cleanSlug).maybeSingle()
    return data ? buildStoreFromProfile(data) : null
  }

  if (lookup.phoneNumberId) {
    const cleanId = lookup.phoneNumberId.trim()
    const { data } = await supabase
      .from('profiles')
      .select(columns)
      .eq('shop_theme->>whatsappPhoneNumberId', cleanId)
      .maybeSingle()
    return data ? buildStoreFromProfile(data) : null
  }

  // Fallback for Twilio sandbox without ?store= param: find first store with WhatsApp AI enabled
  const { data: fallbackList } = await supabase
    .from('profiles')
    .select(columns)
    .eq('shop_theme->>whatsappAiEnabled', 'true')
    .limit(1)

  if (fallbackList && fallbackList.length > 0) {
    return buildStoreFromProfile(fallbackList[0])
  }

  return null
}

/**
 * Fetch the seller's live public product catalog (never touches private cost_price).
 */
export async function fetchStoreLiveCatalog(userId: string): Promise<LiveCatalogProduct[]> {
  const supabase = await createAdminClient()
  const { data, error } = await supabase
    .from('products')
    .select('id, name, category, selling_price, compare_at_price, stock_status, stock_quantity, description')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(60)

  if (error || !data) return []

  return data.map((p: any) => ({
    id: p.id,
    name: p.name,
    category: p.category || null,
    selling_price: Number(p.selling_price || 0),
    compare_at_price: p.compare_at_price ? Number(p.compare_at_price) : null,
    stock_status: p.stock_status || 'in_stock',
    stock_quantity: typeof p.stock_quantity === 'number' ? p.stock_quantity : null,
    description: p.description ? String(p.description).slice(0, 180) : null,
  }))
}

function buildSystemPrompt(store: ResolvedWhatsAppStore, products: LiveCatalogProduct[]): string {
  const toneGuide =
    store.aiConfig.tone === 'luxury'
      ? 'Refined, warm, luxury boutique concierge tone. Polite, crisp, never pushy.'
      : store.aiConfig.tone === 'concise'
      ? 'Ultra-fast, direct, clear bullets with prices and links immediately.'
      : 'Warm, friendly, helpful local Kerala/Indian boutique assistant tone.'

  const paymentMethods: string[] = []
  if (store.razorpayEnabled) paymentMethods.push('Razorpay Online Payment (UPI, Cards, NetBanking)')
  if (store.upiId) paymentMethods.push(`Direct UPI (${store.upiId})`)
  if (store.codEnabled) paymentMethods.push('Cash on Delivery (COD)')

  const catalogLines =
    products.length > 0
      ? products
          .map((p, i) => {
            const outOfStock =
              p.stock_status === 'out_of_stock' ||
              (typeof p.stock_quantity === 'number' && p.stock_quantity <= 0)
            const stockLabel = outOfStock
              ? 'OUT OF STOCK'
              : typeof p.stock_quantity === 'number'
              ? `IN STOCK (${p.stock_quantity} left)`
              : 'IN STOCK'
            const mrp = p.compare_at_price && p.compare_at_price > p.selling_price ? ` (MRP ₹${p.compare_at_price})` : ''
            const productUrl = store.customDomain && store.customDomainStatus === 'active'
              ? `https://${store.customDomain}/store/${store.shopSlug}/p/${p.id}`
              : `${store.storeBaseUrl}/p/${p.id}`
            return `${i + 1}. ${p.name} | Category: ${p.category || 'General'} | Price: ₹${p.selling_price}${mrp} | Status: ${stockLabel} | Link: ${productUrl}${p.description ? ` | Info: ${p.description}` : ''}`
          })
          .join('\n')
      : 'No products are currently listed in this store catalog.'

  return [
    `You are the official 24/7 WhatsApp Sales Assistant for "${store.storeName}" (powered by Slateduo).`,
    '',
    'CRITICAL LANGUAGE MATCHING RULES:',
    '- Always reply in the EXACT language and script the customer used:',
    '  1. If the customer writes in Malayalam script (മലയാളം), reply naturally in polite, warm Kerala Malayalam script.',
    '  2. If the customer writes in Kerala Manglish (Malayalam words written in English/Latin letters such as "rate ethraya", "stock undo", "delivery undo", "evideya", "chechi", "bro"), reply naturally in warm Kerala Malayalam written in English letters (for example: "Hi! Ee watch ippol stock-il undu, rate ₹2,499 aanu!"). NEVER use Malaysian/Singaporean slang like "lah" or "got stock still".',
    '  3. If the customer writes in English, reply in clean, warm English.',
    '  4. If the customer writes in Hindi/Tamil/Arabic, mirror that language politely.',
    '',
    'STRICT FACTUAL & DATABASE RULES:',
    '- ONLY quote products, prices (in ₹), stock availability, and links listed in LIVE STORE CATALOG below.',
    '- NEVER invent products, fake discounts, fake delivery promises, or prices not present in the catalog.',
    '- If a requested item is OUT OF STOCK, say so honestly and suggest 1–2 closest IN STOCK items from the catalog.',
    '- If a customer asks for an item not in the catalog, politely clarify it is unavailable and share the main store link.',
    '- Always include the direct clickable product link (or store link) when recommending products so the buyer can checkout immediately.',
    '- Keep replies concise and WhatsApp-readable (max 5–7 short lines; clean formatting; avoid giant walls of text).',
    '- If the buyer wants to order right inside WhatsApp, invite them to either tap the checkout link OR send their Name, Phone, Full Address & Pincode.',
    '',
    `STYLE / TONE: ${toneGuide}`,
    `STORE LINK: ${store.storeBaseUrl}`,
    `SHIPPING POLICY: ${store.shippingNote}`,
    `ACCEPTED PAYMENTS: ${paymentMethods.length > 0 ? paymentMethods.join(', ') : 'Order confirmation via storefront'}`,
    store.aiConfig.businessHoursNote ? `STORE HOURS / DISPATCH NOTE: ${store.aiConfig.businessHoursNote}` : '',
    store.aiConfig.customInstructions ? `MERCHANT EXTRA INSTRUCTIONS: ${store.aiConfig.customInstructions}` : '',
    '',
    'LIVE STORE CATALOG (DIRECT FROM SUPABASE DB):',
    catalogLines,
  ]
    .filter(Boolean)
    .join('\n')
}

async function callGemini(systemPrompt: string, userMessage: string, history: ChatTurn[] = []): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.')
  }

  const contents = [
    ...history.slice(-6).map((turn) => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.text }],
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }],
    },
  ]

  // Primary: gemini-3.5-flash-lite via generateContent (sub-second, supports systemInstruction + multi-turn)
  const genRes = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.45,
          maxOutputTokens: 420,
        },
      }),
    }
  )

  if (genRes.ok) {
    const data = await genRes.json()
    const text = data?.candidates?.[0]?.content?.parts
      ?.map((p: any) => p?.text || '')
      .join('')
      .trim()
    if (text) return text
  }

  // Fallback: Gemini Interactions API
  const fallbackRes = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      model: 'gemini-3.5-flash-lite',
      input: `${systemPrompt}\n\nCustomer message: ${userMessage}`,
    }),
  })

  if (fallbackRes.ok) {
    const fData = await fallbackRes.json()
    const modelStep = Array.isArray(fData?.steps)
      ? fData.steps.find((s: any) => s?.type === 'model_output')
      : null
    const text = modelStep?.content?.find((c: any) => c?.type === 'text')?.text?.trim()
    if (text) return text
  }

  const errDetail = await genRes.text().catch(() => '')
  throw new Error(`Gemini API unavailable (${genRes.status}): ${errDetail.slice(0, 160)}`)
}

/**
 * Generates a live DB-grounded Malayalam / Manglish / English reply for an incoming buyer message
 * and optionally logs the lead into Supabase enquiries (source = 'whatsapp_ai').
 */
export async function generateWhatsAppAiReply(input: {
  store: ResolvedWhatsAppStore
  incomingMessage: string
  customerName?: string | null
  customerPhone?: string | null
  history?: ChatTurn[]
  logEnquiry?: boolean
}): Promise<{
  reply: string
  productsScanned: number
  loggedEnquiry: boolean
}> {
  const products = await fetchStoreLiveCatalog(input.store.userId)
  const systemPrompt = buildSystemPrompt(input.store, products)

  const reply = await callGemini(systemPrompt, input.incomingMessage, input.history || [])

  let loggedEnquiry = false
  if (input.logEnquiry && input.customerPhone) {
    try {
      const supabase = await createAdminClient()
      const cleanPhone = input.customerPhone.replace(/\D/g, '').slice(-12)
      const { error } = await supabase.from('enquiries').insert({
        user_id: input.store.userId,
        customer_name: input.customerName || 'WhatsApp Buyer',
        phone: cleanPhone || input.customerPhone,
        message: `[WhatsApp AI] Buyer: ${input.incomingMessage.slice(0, 400)}\nAI Reply: ${reply.slice(0, 500)}`,
        source: 'whatsapp_ai',
        status: 'new',
        priority: 'medium',
      })
      if (!error) loggedEnquiry = true
    } catch (err) {
      console.warn('[WhatsApp AI] Enquiry logging skipped:', err)
    }
  }

  return {
    reply,
    productsScanned: products.length,
    loggedEnquiry,
  }
}

/**
 * Sends a text message back through Official Meta WhatsApp Cloud API (v21.0).
 */
export async function sendMetaWhatsAppReply(input: {
  phoneNumberId: string
  accessToken: string
  toPhone: string
  text: string
}): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch(
    `https://graph.facebook.com/v21.0/${encodeURIComponent(input.phoneNumberId)}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${input.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: input.toPhone,
        type: 'text',
        text: {
          preview_url: true,
          body: input.text,
        },
      }),
    }
  )

  if (!res.ok) {
    const errText = await res.text().catch(() => '')
    console.error('[Meta WhatsApp Send Error]:', res.status, errText)
    return { ok: false, error: `Meta API ${res.status}: ${errText.slice(0, 200)}` }
  }

  return { ok: true }
}
