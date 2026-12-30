'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  KeyRound,
  Loader2,
  MessageSquare,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Store,
  Trash2,
  Zap,
  AlertCircle,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils/cn'

type ToneOption = 'friendly' | 'luxury' | 'concise'

interface WhatsAppAiState {
  storeName: string
  shopSlug: string
  storeUrl: string
  catalogCount: number
  inStockCount: number
  geminiConfigured: boolean
  settings: {
    enabled: boolean
    tone: ToneOption
    customInstructions: string
    businessHoursNote: string
    phoneNumberId: string
    hasAccessToken: boolean
  }
  webhooks: {
    metaCallbackUrl: string
    metaVerifyToken: string
    twilioSandboxUrl: string
  }
}

interface SimMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  productsScanned?: number
  time: string
}

const TONE_OPTIONS: { id: ToneOption; label: string; desc: string }[] = [
  {
    id: 'friendly',
    label: 'Friendly',
    desc: 'Warm Kerala D2C tone — natural Malayalam, Manglish & English',
  },
  {
    id: 'luxury',
    label: 'Luxury Concierge',
    desc: 'Polished, calm, boutique-grade replies for high-ticket brands',
  },
  {
    id: 'concise',
    label: 'Fast & Direct',
    desc: 'Short stock, price & checkout link in 2–3 crisp lines',
  },
]

const QUICK_PROMPTS = [
  {
    label: 'മലയാളം',
    text: 'ഹായ്, ഇപ്പോൾ ഏതൊക്കെ products stock ഉണ്ട്? വില എത്രയാ?',
  },
  {
    label: 'Manglish',
    text: 'bro watch stock undo? rate ethraya? COD undo?',
  },
  {
    label: 'English',
    text: 'Hi! What products are currently in stock and how do I place an order?',
  },
]

function formatNow(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function WhatsAppAiSettingsPage() {
  const [data, setData] = useState<WhatsAppAiState | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saveBanner, setSaveBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  )

  // Editable form state
  const [enabled, setEnabled] = useState(false)
  const [tone, setTone] = useState<ToneOption>('friendly')
  const [businessHoursNote, setBusinessHoursNote] = useState('')
  const [customInstructions, setCustomInstructions] = useState('')
  const [phoneNumberId, setPhoneNumberId] = useState('')
  const [accessToken, setAccessToken] = useState('')
  const [hasAccessToken, setHasAccessToken] = useState(false)
  const [clearAccessToken, setClearAccessToken] = useState(false)

  // Channel tab state
  const [channelTab, setChannelTab] = useState<'twilio' | 'meta'>('twilio')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  // Live Simulator state
  const [simMessages, setSimMessages] = useState<SimMessage[]>([])
  const [simInput, setSimInput] = useState('')
  const [simLoading, setSimLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    fetchSettings()
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [simMessages, simLoading])

  async function fetchSettings() {
    try {
      setLoading(true)
      setLoadError(null)
      const res = await fetch('/api/whatsapp-ai/settings')
      const json = await res.json()
      if (!res.ok) {
        throw new Error(json.error || 'Could not load WhatsApp AI settings')
      }
      setData(json)
      setEnabled(Boolean(json.settings.enabled))
      setTone((json.settings.tone as ToneOption) || 'friendly')
      setBusinessHoursNote(json.settings.businessHoursNote || '')
      setCustomInstructions(json.settings.customInstructions || '')
      setPhoneNumberId(json.settings.phoneNumberId || '')
      setHasAccessToken(Boolean(json.settings.hasAccessToken))
      setAccessToken('')
      setClearAccessToken(false)
    } catch (err: any) {
      setLoadError(err.message || 'Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  async function handleSave(e?: React.FormEvent) {
    if (e) e.preventDefault()
    setSaving(true)
    setSaveBanner(null)
    try {
      const res = await fetch('/api/whatsapp-ai/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enabled,
          tone,
          businessHoursNote,
          customInstructions,
          phoneNumberId,
          accessToken: accessToken.trim() || undefined,
          clearAccessToken,
        }),
      })
      const json = await res.json()
      if (!res.ok) {
        throw new Error(json.error || 'Failed to save configuration')
      }
      setHasAccessToken(Boolean(json.hasAccessToken))
      setAccessToken('')
      setClearAccessToken(false)
      setSaveBanner({
        type: 'success',
        text: enabled
          ? 'Saved! Your 24/7 WhatsApp AI Autopilot is now ACTIVE against your live catalog.'
          : 'Configuration saved. Enable the Autopilot switch whenever you are ready to go live.',
      })
    } catch (err: any) {
      setSaveBanner({
        type: 'error',
        text: err.message || 'Something went wrong while saving.',
      })
    } finally {
      setSaving(false)
    }
  }

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      // Fallback ignored if clipboard is blocked
    }
  }

  async function sendSimulation(overrideText?: string) {
    const text = (overrideText ?? simInput).trim()
    if (!text || simLoading) return

    const userMsg: SimMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      time: formatNow(),
    }

    const nextHistory = [...simMessages, userMsg]
    setSimMessages(nextHistory)
    if (!overrideText) setSimInput('')
    setSimLoading(true)

    try {
      const res = await fetch('/api/whatsapp-ai/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: simMessages.slice(-6).map((m) => ({
            role: m.role,
            text: m.text,
          })),
          tone,
          customInstructions,
          businessHoursNote,
        }),
      })
      const json = await res.json()
      if (!res.ok) {
        throw new Error(json.error || 'Failed to simulate reply')
      }

      setSimMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: json.reply,
          productsScanned: json.productsScanned,
          time: formatNow(),
        },
      ])
    } catch (err: any) {
      setSimMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: `Error: ${err.message || 'Could not reach Gemini AI right now.'}`,
          time: formatNow(),
        },
      ])
    } finally {
      setSimLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-muted-foreground gap-2.5">
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading WhatsApp AI Autopilot...
      </div>
    )
  }

  if (loadError || !data) {
    return (
      <Card className="border-destructive/30">
        <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold">Failed to load WhatsApp AI settings</p>
              <p className="text-xs text-muted-foreground mt-0.5">{loadError}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={fetchSettings}>
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Retry
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header & Live Status Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              WhatsApp AI Autopilot
            </h2>
            <Badge
              variant="outline"
              className={cn(
                'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border',
                enabled
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                  : 'bg-muted text-muted-foreground border-border'
              )}
            >
              <span
                className={cn(
                  'inline-block w-1.5 h-1.5 rounded-full mr-1.5',
                  enabled ? 'bg-emerald-500 animate-pulse' : 'bg-muted-foreground/50'
                )}
              />
              {enabled ? 'Autopilot Live' : 'Paused'}
            </Badge>
            <Badge
              variant="outline"
              className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-primary/5 border-border"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Malayalam · Manglish · English
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Replies to WhatsApp buyers 24/7 using your live Supabase catalog, prices, and stock —
            and automatically saves buyer enquiries into your dashboard.
          </p>
        </div>

        {/* Live Catalog Sync Pill */}
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shrink-0">
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Store className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold leading-tight">{data.storeName}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {data.inStockCount} in stock · {data.catalogCount} total products synced
            </p>
          </div>
        </div>
      </div>

      {!data.geminiConfigured && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-700 dark:text-amber-300 flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>
            <strong>GEMINI_API_KEY</strong> is not configured on this server environment yet.
          </span>
        </div>
      )}

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Configuration + Channel Connection */}
        <div className="xl:col-span-7 space-y-6 min-w-0">
          {/* CARD 1: AI Behavior & Store Brain */}
          <form onSubmit={handleSave}>
            <Card className="overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                      <Bot className="w-4 h-4 text-primary" />
                      AI Sales Agent Settings
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Control how your AI assistant speaks to customers on WhatsApp.
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/30 px-3 py-2 shrink-0">
                    <Label
                      htmlFor="wa-ai-enabled"
                      className="text-xs font-semibold cursor-pointer"
                    >
                      {enabled ? 'Active' : 'Off'}
                    </Label>
                    <Switch
                      id="wa-ai-enabled"
                      checked={enabled}
                      onCheckedChange={setEnabled}
                    />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5">
                {/* Tone Selector */}
                <div className="space-y-2.5">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Conversation Tone
                  </Label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {TONE_OPTIONS.map((opt) => {
                      const active = tone === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTone(opt.id)}
                          className={cn(
                            'text-left rounded-xl border p-3 transition-all',
                            active
                              ? 'border-primary bg-primary/5 ring-1 ring-primary/40'
                              : 'border-border bg-background hover:bg-muted/40'
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">{opt.label}</span>
                            {active && <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />}
                          </div>
                          <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                            {opt.desc}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Delivery / Business Hours Note */}
                <div className="space-y-2">
                  <Label htmlFor="wa-hours" className="text-xs font-semibold">
                    Dispatch & Delivery Promise
                  </Label>
                  <Input
                    id="wa-hours"
                    value={businessHoursNote}
                    onChange={(e) => setBusinessHoursNote(e.target.value)}
                    placeholder="e.g., Same-day dispatch before 4 PM. Kerala delivery 1–2 days, All-India 3–5 days."
                    maxLength={200}
                  />
                </div>

                {/* Custom Store Instructions */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="wa-instructions" className="text-xs font-semibold">
                      Custom Store Instructions (Optional)
                    </Label>
                    <span className="text-[10px] text-muted-foreground">
                      {customInstructions.length}/1000
                    </span>
                  </div>
                  <Textarea
                    id="wa-instructions"
                    rows={3}
                    value={customInstructions}
                    onChange={(e) => setCustomInstructions(e.target.value)}
                    placeholder="e.g., Mention free express shipping above ₹1,999. We accept Razorpay UPI, cards, and COD. Do not offer extra discounts beyond listed price."
                    maxLength={1000}
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Security rule: Cost prices and profit margins are strictly hidden from the AI
                    automatically.
                  </p>
                </div>

                {saveBanner && (
                  <div
                    className={cn(
                      'rounded-xl px-3.5 py-2.5 text-xs flex items-center gap-2 border',
                      saveBanner.type === 'success'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                        : 'bg-destructive/10 text-destructive border-destructive/25'
                    )}
                  >
                    {saveBanner.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{saveBanner.text}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <Button type="submit" disabled={saving} className="rounded-xl px-5">
                    {saving ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5 mr-2" />
                        Save Configuration
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>

          {/* CARD 2: Connect Real WhatsApp Number */}
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                Connect Real WhatsApp Number
              </CardTitle>
              <CardDescription className="text-xs">
                Test on your real phone in 2 minutes via Twilio Sandbox, or connect your own
                business number via Meta Cloud API.
              </CardDescription>

              {/* Channel Switcher Pills */}
              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-muted/60 p-1 mt-3">
                <button
                  type="button"
                  onClick={() => setChannelTab('twilio')}
                  className={cn(
                    'rounded-lg px-3 py-2 text-xs font-semibold transition-all',
                    channelTab === 'twilio'
                      ? 'bg-background text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  Instant Test (Twilio Sandbox)
                </button>
                <button
                  type="button"
                  onClick={() => setChannelTab('meta')}
                  className={cn(
                    'rounded-lg px-3 py-2 text-xs font-semibold transition-all',
                    channelTab === 'meta'
                      ? 'bg-background text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  Official Meta Cloud API
                </button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {channelTab === 'twilio' ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5 text-xs leading-relaxed">
                    <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                      Zero Facebook Login Needed — Works 100% From Laptop
                    </p>
                    <p className="text-muted-foreground mt-1">
                      Connect your real WhatsApp phone to your live{' '}
                      <strong className="text-foreground">{data.storeName}</strong> database in 2
                      minutes using Twilio&apos;s free WhatsApp Sandbox.
                    </p>
                  </div>

                  {/* Store Webhook URL */}
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">
                      Your Store Webhook URL (Paste into Twilio)
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        readOnly
                        value={data.webhooks.twilioSandboxUrl}
                        className="font-mono text-xs bg-muted/40"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="shrink-0"
                        onClick={() => copyText('twilio', data.webhooks.twilioSandboxUrl)}
                      >
                        {copiedKey === 'twilio' ? (
                          <>
                            <Check className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 mr-1" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* 3 Steps */}
                  <ol className="space-y-2.5 text-xs text-muted-foreground rounded-xl border border-border bg-muted/20 p-4">
                    <li className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                        1
                      </span>
                      <span>
                        Open{' '}
                        <a
                          href="https://www.twilio.com/try-twilio"
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-foreground underline underline-offset-2 inline-flex items-center gap-0.5"
                        >
                          twilio.com/try-twilio
                          <ExternalLink className="w-3 h-3" />
                        </a>{' '}
                        and create a free account (email + phone OTP only, no card needed).
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                        2
                      </span>
                      <span>
                        In Twilio Console go to{' '}
                        <strong className="text-foreground">
                          Messaging → Try it out → Send a WhatsApp message
                        </strong>{' '}
                        and send the shown <code className="text-foreground">join ...</code> code
                        from your WhatsApp.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                        3
                      </span>
                      <span>
                        Click <strong className="text-foreground">Sandbox Settings</strong>, paste
                        the Webhook URL above into{' '}
                        <strong className="text-foreground">
                          &ldquo;When a message comes in&rdquo;
                        </strong>{' '}
                        (POST), click <strong className="text-foreground">Save</strong> — then
                        turn <strong className="text-foreground">Active</strong> ON above and text
                        the sandbox number in Malayalam or Manglish!
                      </span>
                    </li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Meta Webhook Details */}
                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-muted/20 p-3.5">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Callback URL (Meta Webhook)
                      </Label>
                      <div className="flex items-center gap-2">
                        <Input
                          readOnly
                          value={data.webhooks.metaCallbackUrl}
                          className="font-mono text-xs bg-background"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="shrink-0"
                          onClick={() => copyText('metaUrl', data.webhooks.metaCallbackUrl)}
                        >
                          {copiedKey === 'metaUrl' ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Verify Token
                      </Label>
                      <div className="flex items-center gap-2">
                        <Input
                          readOnly
                          value={data.webhooks.metaVerifyToken}
                          className="font-mono text-xs bg-background"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="shrink-0"
                          onClick={() => copyText('metaToken', data.webhooks.metaVerifyToken)}
                        >
                          {copiedKey === 'metaToken' ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Per-Store Meta Credentials */}
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="meta-phone-id" className="text-xs font-semibold">
                        Meta Phone Number ID
                      </Label>
                      <Input
                        id="meta-phone-id"
                        value={phoneNumberId}
                        onChange={(e) => setPhoneNumberId(e.target.value)}
                        placeholder="e.g., 512345678901234"
                        className="font-mono text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="meta-access-token" className="text-xs font-semibold">
                          Meta Cloud API Access Token
                        </Label>
                        {hasAccessToken && !clearAccessToken && (
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              AES-256 Encrypted
                            </span>
                            <button
                              type="button"
                              onClick={() => setClearAccessToken(true)}
                              className="text-[11px] text-destructive hover:underline inline-flex items-center gap-0.5"
                            >
                              <Trash2 className="w-3 h-3" />
                              Remove
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="relative">
                        <KeyRound className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                          id="meta-access-token"
                          type="password"
                          value={accessToken}
                          onChange={(e) => {
                            setAccessToken(e.target.value)
                            setClearAccessToken(false)
                          }}
                          placeholder={
                            hasAccessToken && !clearAccessToken
                              ? '•••••••••••••••• (Saved — paste new token to replace)'
                              : 'EAA...'
                          }
                          className="pl-9 font-mono text-xs"
                        />
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        Subscribe to the <code className="text-foreground">messages</code> webhook
                        field in Meta App Dashboard, then click <strong>Save Configuration</strong>{' '}
                        above.
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={saving}
                        onClick={() => handleSave()}
                      >
                        {saving ? (
                          <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                        ) : (
                          <Check className="w-3.5 h-3.5 mr-1.5" />
                        )}
                        Save Meta Credentials
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN: Live WhatsApp Simulator */}
        <div className="xl:col-span-5 xl:sticky xl:top-6 min-w-0">
          <Card className="overflow-hidden border-border shadow-sm">
            {/* WhatsApp-style Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-border bg-muted/40">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <MessageSquare className="w-4 h-4" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{data.storeName} AI</p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium truncate">
                    Live Catalog Simulator · {data.catalogCount} products
                  </p>
                </div>
              </div>
              {simMessages.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2.5 text-xs text-muted-foreground"
                  onClick={() => setSimMessages([])}
                >
                  <RefreshCw className="w-3.5 h-3.5 mr-1" />
                  Reset
                </Button>
              )}
            </div>

            {/* Quick Test Language Chips */}
            <div className="px-4 py-2.5 border-b border-border/60 bg-background/60 flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mr-1">
                Quick test:
              </span>
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  disabled={simLoading}
                  onClick={() => sendSimulation(q.text)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-border bg-muted/40 hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50"
                >
                  {q.label}
                </button>
              ))}
            </div>

            {/* Chat Messages Window */}
            <div className="p-4 space-y-3 min-h-[340px] max-h-[440px] overflow-y-auto bg-muted/15">
              {/* System Intro Bubble */}
              <div className="mx-auto max-w-[92%] rounded-xl border border-border/70 bg-card/80 px-3.5 py-2.5 text-center text-[11px] text-muted-foreground">
                Test real buyer messages in <strong className="text-foreground">Malayalam</strong>,{' '}
                <strong className="text-foreground">Manglish</strong>, or{' '}
                <strong className="text-foreground">English</strong>. Every reply reads your live
                Supabase products &amp; stock in real time.
              </div>

              {simMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex flex-col max-w-[88%]',
                    msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  )}
                >
                  <div
                    className={cn(
                      'rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap break-words shadow-xs',
                      msg.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-sm'
                        : 'bg-card border border-border text-foreground rounded-bl-sm'
                    )}
                  >
                    {msg.text}
                  </div>
                  <div className="flex items-center gap-2 mt-1 px-1 text-[10px] text-muted-foreground">
                    <span>{msg.time}</span>
                    {msg.role === 'assistant' && typeof msg.productsScanned === 'number' && (
                      <span>· DB checked ({msg.productsScanned} products)</span>
                    )}
                  </div>
                </div>
              ))}

              {simLoading && (
                <div className="flex items-start max-w-[80%]">
                  <div className="rounded-2xl rounded-bl-sm bg-card border border-border px-4 py-3 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendSimulation()
              }}
              className="p-3 border-t border-border bg-card flex items-center gap-2"
            >
              <Input
                value={simInput}
                onChange={(e) => setSimInput(e.target.value)}
                placeholder="Type in Malayalam, Manglish, or English..."
                disabled={simLoading}
                className="text-xs sm:text-sm rounded-xl"
              />
              <Button
                type="submit"
                size="icon"
                disabled={simLoading || !simInput.trim()}
                className="rounded-xl shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {simLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
