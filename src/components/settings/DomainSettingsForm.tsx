'use client'

import { useState, useEffect } from 'react'
import { 
  Globe, CheckCircle2, AlertCircle, Copy, ExternalLink, 
  Sparkles, RefreshCw, Trash2, ArrowRight, ShieldCheck, HelpCircle 
} from 'lucide-react'

interface DnsTxtRecord {
  type: string
  domain: string
  value: string
  reason: string
}

interface DomainInfo {
  hasDomain: boolean
  domain?: string
  status?: 'pending' | 'active' | 'error'
  shopSlug?: string
  verifiedAt?: string
  misconfigured?: boolean
  domainVerified?: boolean
  warning?: string
  dnsInstructions?: {
    isApex?: boolean
    aRecord: { type: string; name: string; value: string } | null
    cnameRecord: { type: string; name: string; value: string }
    txtRecords?: DnsTxtRecord[]
  }
}

interface Props {
  shopSlug: string
  isProUser?: boolean
}

export function DomainSettingsForm({ shopSlug, isProUser = true }: Props) {
  const [domainInfo, setDomainInfo] = useState<DomainInfo | null>(null)
  const [inputDomain, setInputDomain] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [copiedSlug, setCopiedSlug] = useState(false)
  const [copiedA, setCopiedA] = useState(false)
  const [copiedCNAME, setCopiedCNAME] = useState(false)
  const [copiedTXT, setCopiedTXT] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const [baseUrl, setBaseUrl] = useState<string>('')

  useEffect(() => {
    // Dynamic base URL check: use window.location.origin when in browser, or env fallback
    if (typeof window !== 'undefined') {
      setBaseUrl(window.location.origin)
    } else {
      setBaseUrl(process.env.NEXT_PUBLIC_APP_URL || 'https://slateduo.com')
    }
  }, [])

  const effectiveBase = baseUrl || (process.env.NEXT_PUBLIC_APP_URL || 'https://slateduo.com')
  const activeSlug = shopSlug || domainInfo?.shopSlug || 'my-store'
  const storefrontUrl = `${effectiveBase}/store/${activeSlug}`

  useEffect(() => {
    fetchDomainStatus()
  }, [])

  async function fetchDomainStatus() {
    try {
      setLoading(true)
      const res = await fetch('/api/domains')
      const data = await res.json()

      if (res.ok) {
        setDomainInfo(data)
        if (data.domain) setInputDomain(data.domain)
      }
    } catch (e) {
      console.error('Failed to load domain settings:', e)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddDomain(e: React.FormEvent) {
    e.preventDefault()
    setErrorMsg(null)
    setSuccessMsg(null)

    if (!inputDomain.trim()) {
      setErrorMsg('Please enter a domain name.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/domains', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: inputDomain }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to add custom domain')
      }

      setSuccessMsg('Custom domain attached! Please add the DNS records below to activate HTTPS.')
      fetchDomainStatus()
    } catch (err: any) {
      setErrorMsg(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleVerifyDomain() {
    setVerifying(true)
    setErrorMsg(null)
    setSuccessMsg(null)

    try {
      const res = await fetch('/api/domains')
      const data = await res.json()

      if (data.status === 'active') {
        setSuccessMsg('Success! Your custom domain is fully active and secured with SSL.')
      } else if (data.warning) {
        setErrorMsg(data.warning)
      } else if (data.dnsInstructions?.txtRecords?.length) {
        setErrorMsg('Ownership verification required: please add the TXT record shown below in your domain DNS, then check again.')
      } else {
        setErrorMsg('DNS records not detected yet. DNS changes can take 5–15 minutes to propagate. Please check again shortly.')
      }
      setDomainInfo(data)
    } catch (e: any) {
      setErrorMsg(e.message || 'Verification failed')
    } finally {
      setVerifying(false)
    }
  }

  async function handleRemoveDomain() {
    if (!confirm('Are you sure you want to remove your custom domain? Your store will fallback to your free subdomain.')) return

    try {
      setSubmitting(true)
      const res = await fetch('/api/domains', { method: 'DELETE' })
      if (res.ok) {
        setInputDomain('')
        setDomainInfo(null)
        setSuccessMsg('Custom domain removed successfully.')
        fetchDomainStatus()
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'Failed to remove domain')
    } finally {
      setSubmitting(false)
    }
  }

  function copyToClipboard(text: string, setCopiedFn: (val: boolean) => void) {
    navigator.clipboard.writeText(text)
    setCopiedFn(true)
    setTimeout(() => setCopiedFn(false), 2000)
  }

  return (
    <div className="space-y-6">
      
      {/* ── CARD 1: Standard Subdomain (₹0 Free Plan) ── */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl px-1 py-3 sm:p-6 border-0 sm:border border-slate-200/80 dark:border-slate-800 shadow-none sm:shadow-sm relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2.5 rounded-xl bg-muted text-foreground shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">Standard Storefront URL</h3>
                <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 tracking-wider shrink-0">
                  Included Free
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Every Slateduo seller gets an automatic, instant storefront web address.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-slate-50 dark:bg-slate-950/60 rounded-xl p-3 border border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 truncate">
            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Live URL:</span>
            <a 
              href={storefrontUrl} 
              target="_blank" 
              rel="noreferrer"
              className="text-xs sm:text-sm font-semibold text-foreground hover:underline flex items-center gap-1 truncate"
            >
              {storefrontUrl}
              <ExternalLink className="w-3 h-3 flex-shrink-0" />
            </a>
          </div>

          <button
            onClick={() => copyToClipboard(storefrontUrl, setCopiedSlug)}
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Copy className="w-3.5 h-3.5 text-slate-400" />
            {copiedSlug ? 'Copied!' : 'Copy Link'}
          </button>
        </div>
      </div>

      {/* ── CARD 2: White-Label Custom Domain (₹999 Pro Plan) ── */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl px-1 py-3 sm:p-6 border-0 sm:border border-slate-200/80 dark:border-slate-800 shadow-none sm:shadow-sm relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-start sm:items-center gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">White-Label Custom Domain</h3>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 tracking-wider shrink-0">
                  Growth Pro Plan
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Connect your own domain name (e.g. <span className="font-semibold text-slate-700 dark:text-slate-300">www.mybrandstore.com</span>) to build instant brand trust.
              </p>
            </div>
          </div>
        </div>

        {/* Feedback Alert Messages */}
        {errorMsg && (
          <div className="mt-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">{errorMsg}</div>
          </div>
        )}

        {successMsg && (
          <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1 font-medium">{successMsg}</div>
          </div>
        )}

        {/* Form Body */}
        {loading ? (
          <div className="mt-6 flex items-center justify-center py-6 text-slate-400 text-xs gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-foreground" />
            Loading domain setup...
          </div>
        ) : domainInfo?.hasDomain ? (
          /* Active / Pending Domain State */
          <div className="mt-6 space-y-5">
            
            {/* Status Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 gap-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${domainInfo.status === 'active' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' : 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'}`}>
                  {domainInfo.status === 'active' ? <CheckCircle2 className="w-5 h-5" /> : <RefreshCw className="w-5 h-5 animate-spin" />}
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                    {domainInfo.domain}
                    <a href={`https://${domainInfo.domain}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Status:{' '}
                    <span className={`font-semibold ${domainInfo.status === 'active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                      {domainInfo.status === 'active' ? 'Connected & Secured (SSL Active)' : 'Pending DNS Propagation'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleVerifyDomain}
                  disabled={verifying}
                  className="px-3.5 py-2 rounded-full bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${verifying ? 'animate-spin' : ''}`} />
                  {verifying ? 'Verifying...' : 'Check DNS Status'}
                </button>
                <button
                  onClick={handleRemoveDomain}
                  disabled={submitting}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 transition-colors"
                  title="Remove domain"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* DNS Setup Guide Box */}
            <div className="p-5 rounded-xl bg-slate-900 dark:bg-slate-950 text-white space-y-4 shadow-lg border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-300">Required DNS Records (GoDaddy / Namecheap / Cloudflare)</span>
                </div>
                <span className="text-[11px] text-slate-400">
                  {domainInfo.dnsInstructions?.aRecord
                    ? 'Add these 2 records in your domain registrar'
                    : 'Add this CNAME record in your domain registrar'}
                </span>
              </div>

              <div className={`grid grid-cols-1 ${domainInfo.dnsInstructions?.aRecord ? 'md:grid-cols-2' : ''} gap-3 text-xs`}>

                {/* Record A (only for apex/root domains) */}
                {domainInfo.dnsInstructions?.aRecord && (
                  <div className="bg-slate-800/80 dark:bg-slate-900 rounded-lg p-3 border border-slate-700/60 space-y-1.5">
                    <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
                      <span>RECORD 1 (Root Domain)</span>
                      <span className="text-emerald-400 font-semibold">TYPE: {domainInfo.dnsInstructions.aRecord.type}</span>
                    </div>
                    <div className="flex items-center justify-between font-mono bg-slate-950 p-2 rounded text-slate-200">
                      <div>
                        <div>Host: <span className="text-amber-300">{domainInfo.dnsInstructions.aRecord.name}</span></div>
                        <div>Value: <span className="text-emerald-300">{domainInfo.dnsInstructions.aRecord.value}</span></div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(domainInfo.dnsInstructions!.aRecord!.value, setCopiedA)}
                        className="px-2 py-1 rounded text-[11px] text-slate-300 hover:text-white flex items-center gap-1"
                        title="Copy IP value"
                      >
                        {copiedA ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Record CNAME */}
                <div className="bg-slate-800/80 dark:bg-slate-900 rounded-lg p-3 border border-slate-700/60 space-y-1.5">
                  <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
                    <span>{domainInfo.dnsInstructions?.aRecord ? 'RECORD 2 (WWW Prefix)' : 'SUBDOMAIN RECORD'}</span>
                    <span className="text-emerald-400 font-semibold">TYPE: {domainInfo.dnsInstructions?.cnameRecord?.type || 'CNAME'}</span>
                  </div>
                  <div className="flex items-center justify-between font-mono bg-slate-950 p-2 rounded text-slate-200">
                    <div>
                      <div>Host: <span className="text-amber-300">{domainInfo.dnsInstructions?.cnameRecord?.name || 'www'}</span></div>
                      <div>Value: <span className="text-emerald-300">{domainInfo.dnsInstructions?.cnameRecord?.value || 'cname.vercel-dns.com'}</span></div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(
                          domainInfo.dnsInstructions?.cnameRecord?.value || 'cname.vercel-dns.com',
                          setCopiedCNAME
                        )
                      }
                      className="px-2 py-1 rounded text-[11px] text-slate-300 hover:text-white flex items-center gap-1"
                      title="Copy CNAME value"
                    >
                      {copiedCNAME ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

              </div>

              {/* Optional TXT Ownership Verification Records from Vercel */}
              {domainInfo.dnsInstructions?.txtRecords && domainInfo.dnsInstructions.txtRecords.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                    Additional Ownership Verification (TXT Record)
                  </div>
                  {domainInfo.dnsInstructions.txtRecords.map((rec, idx) => (
                    <div key={`${rec.domain}-${idx}`} className="bg-slate-800/80 dark:bg-slate-900 rounded-lg p-3 border border-amber-500/30 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
                        <span>OWNERSHIP CHECK</span>
                        <span className="text-amber-300 font-semibold">TYPE: {rec.type}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 font-mono bg-slate-950 p-2 rounded text-slate-200">
                        <div className="min-w-0 break-all">
                          <div>Host: <span className="text-amber-300">{rec.domain}</span></div>
                          <div>Value: <span className="text-emerald-300">{rec.value}</span></div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(rec.value)
                            setCopiedTXT(rec.value)
                            setTimeout(() => setCopiedTXT(null), 2000)
                          }}
                          className="px-2 py-1 rounded text-[11px] text-slate-300 hover:text-white shrink-0"
                          title="Copy TXT value"
                        >
                          {copiedTXT === rec.value ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        ) : (
          /* Add Domain Input Form */
          <form onSubmit={handleAddDomain} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Enter Your Custom Domain Name</label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-2">
                <div className="relative flex-1 w-full">
                  <input
                    type="text"
                    value={inputDomain}
                    onChange={(e) => setInputDomain(e.target.value)}
                    placeholder="e.g. fashionhubstore.com or shop.fashionhub.in"
                    className="w-full pl-3.5 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto justify-center px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs transition-all flex items-center gap-2 disabled:opacity-50 shrink-0"
                >
                  {submitting ? 'Connecting...' : 'Connect Domain'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              After connecting, SSL (HTTPS) certificate will be automatically issued free of charge.
            </p>
          </form>
        )}

      </div>

    </div>
  )
}
