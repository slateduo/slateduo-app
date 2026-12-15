/**
 * Vercel Domains Integration Service
 * Automates custom domain registration, DNS config verification, and SSL certificate issuance
 * for Growth Pro & Autopilot subscribers via the Vercel REST API.
 */

const VERCEL_API_URL = 'https://api.vercel.com'

const MULTI_PART_TLDS = new Set([
  'co.in',
  'com.in',
  'org.in',
  'net.in',
  'ac.in',
  'edu.in',
  'gov.in',
  'co.uk',
  'org.uk',
  'ac.uk',
  'com.au',
  'net.au',
  'org.au',
  'co.nz',
  'com.sg',
  'com.my',
  'com.br',
  'com.mx',
  'co.za',
  'co.jp',
  'co.kr',
])

function getVercelConfig() {
  const projectId = process.env.VERCEL_PROJECT_ID?.trim()
  const authToken = process.env.VERCEL_AUTH_TOKEN?.trim()
  const teamId = process.env.VERCEL_TEAM_ID?.trim()

  return { projectId, authToken, teamId }
}

function teamQuery(teamId?: string) {
  return teamId ? `?teamId=${encodeURIComponent(teamId)}` : ''
}

/**
 * Clean domain string by stripping protocols, paths, ports, and leading www.
 */
export function cleanDomain(domainInput: string): string {
  return domainInput
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .replace(/:\d+$/, '')
    .replace(/\.+$/, '')
    .replace(/^www\./, '')
}

/**
 * Validate hostname syntax and disallow platform/internal domains.
 */
export function isValidCustomDomain(domain: string): boolean {
  const normalized = cleanDomain(domain)
  if (!normalized || normalized.length < 4 || normalized.length > 253) return false
  if (!normalized.includes('.')) return false

  const rootDomain = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'slateduo.com').toLowerCase()
  if (
    normalized === rootDomain ||
    normalized.endsWith(`.${rootDomain}`) ||
    normalized === 'localhost' ||
    normalized.endsWith('.localhost') ||
    normalized.endsWith('.vercel.app')
  ) {
    return false
  }

  // Standard RFC-1035 domain label validation
  const domainRegex = /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))+$/
  return domainRegex.test(normalized)
}

/**
 * Detect whether the domain is an apex/root domain (e.g. brand.com, brand.co.in)
 * vs a subdomain (e.g. shop.brand.com, shop.brand.co.in).
 */
export function isApexDomain(domain: string): boolean {
  const normalized = cleanDomain(domain)
  const parts = normalized.split('.')
  if (parts.length <= 2) return true
  if (parts.length === 3) {
    const lastTwo = `${parts[1]}.${parts[2]}`
    return MULTI_PART_TLDS.has(lastTwo)
  }
  return false
}

/**
 * Extract the subdomain host label for CNAME setup (e.g. "shop" for "shop.brand.in").
 */
export function getSubdomainLabel(domain: string): string | null {
  const normalized = cleanDomain(domain)
  if (isApexDomain(normalized)) return null
  const parts = normalized.split('.')
  const lastTwo = `${parts[parts.length - 2]}.${parts[parts.length - 1]}`
  const apexPartCount = MULTI_PART_TLDS.has(lastTwo) ? 3 : 2
  return parts.slice(0, parts.length - apexPartCount).join('.')
}

export interface VercelVerificationRecord {
  type: string
  domain: string
  value: string
  reason: string
}

export interface VercelDomainResponse {
  name: string
  apexName: string
  projectId: string
  verified: boolean
  verification?: VercelVerificationRecord[]
  error?: {
    code: string
    message: string
  }
}

export interface DomainDnsInstructions {
  isApex: boolean
  aRecord: { type: string; name: string; value: string } | null
  cnameRecord: { type: string; name: string; value: string }
  txtRecords?: VercelVerificationRecord[]
}

export function buildDnsInstructions(
  domain: string,
  verification?: VercelVerificationRecord[]
): DomainDnsInstructions {
  const normalized = cleanDomain(domain)
  const apex = isApexDomain(normalized)
  const subLabel = getSubdomainLabel(normalized)

  return {
    isApex: apex,
    aRecord: apex ? { type: 'A', name: '@', value: '76.76.21.21' } : null,
    cnameRecord: {
      type: 'CNAME',
      name: apex ? 'www' : subLabel || 'www',
      value: 'cname.vercel-dns.com',
    },
    ...(verification && verification.length > 0 ? { txtRecords: verification } : {}),
  }
}

/**
 * Adds custom domain (and www. redirect for apex domains) to Vercel Project via REST API.
 */
export async function addDomainToVercel(domain: string): Promise<{
  success: boolean
  data?: VercelDomainResponse
  wwwAdded?: boolean
  verification?: VercelVerificationRecord[]
  error?: string
}> {
  const { projectId, authToken, teamId } = getVercelConfig()

  const normalizedDomain = cleanDomain(domain)
  if (!isValidCustomDomain(normalizedDomain)) {
    return { success: false, error: 'Please enter a valid custom domain (e.g. mystore.com or shop.mystore.in).' }
  }

  // Only simulate in local development; in production fail loudly if Vercel env vars are missing.
  if (!projectId || !authToken) {
    if (process.env.NODE_ENV === 'production') {
      return {
        success: false,
        error: 'Custom domain provisioning is not configured on the server yet (missing VERCEL_PROJECT_ID or VERCEL_AUTH_TOKEN).',
      }
    }
    console.warn('[Vercel Domains API] Missing VERCEL_PROJECT_ID or VERCEL_AUTH_TOKEN. Running in local simulation mode.')
    return {
      success: true,
      wwwAdded: isApexDomain(normalizedDomain),
      data: {
        name: normalizedDomain,
        apexName: normalizedDomain,
        projectId: 'simulated-project',
        verified: false,
      },
    }
  }

  try {
    const url = `${VERCEL_API_URL}/v10/projects/${encodeURIComponent(projectId)}/domains${teamQuery(teamId)}`
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${authToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: normalizedDomain }),
    })

    const data = await response.json()

    if (!response.ok) {
      if (data.error?.code === 'domain_already_in_use') {
        return { success: false, error: 'This domain is already connected to another Vercel project or account.' }
      }
      if (data.error?.code === 'custom_domain_needs_plan_upgrade') {
        return { success: false, error: 'Vercel project custom domain limit reached (50 domains on Free plan).' }
      }
      return { success: false, error: data.error?.message || 'Failed to add domain to Vercel.' }
    }

    // Also attach www.<domain> -> 308 redirect to <domain> for apex domains (best-effort)
    let wwwAdded = false
    if (isApexDomain(normalizedDomain)) {
      try {
        const wwwRes = await fetch(url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${authToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: `www.${normalizedDomain}`,
            redirect: normalizedDomain,
            redirectStatusCode: 308,
          }),
        })
        wwwAdded = wwwRes.ok
        if (!wwwRes.ok) {
          const wwwErr = await wwwRes.json().catch(() => null)
          console.warn(`[Vercel Domains API] Optional www.${normalizedDomain} attach skipped:`, wwwErr?.error?.message || wwwRes.status)
        }
      } catch (wwwCatchErr) {
        console.warn(`[Vercel Domains API] Optional www.${normalizedDomain} attach error:`, wwwCatchErr)
      }
    }

    return {
      success: true,
      data,
      wwwAdded,
      verification: Array.isArray(data.verification) ? data.verification : undefined,
    }
  } catch (err: any) {
    console.error('[Vercel API Error]:', err)
    return { success: false, error: err.message || 'Network error connecting to domain manager' }
  }
}

/**
 * Verifies BOTH Vercel domain ownership AND live DNS configuration (/v6/domains/{domain}/config).
 * A domain is only truly active when Vercel verifies it AND misconfigured === false.
 */
export async function verifyDomainOnVercel(domain: string): Promise<{
  verified: boolean
  domainVerified: boolean
  misconfigured: boolean
  configuredBy?: string | null
  verification?: VercelVerificationRecord[]
  error?: string
}> {
  const { projectId, authToken, teamId } = getVercelConfig()

  const normalizedDomain = cleanDomain(domain)
  if (!projectId || !authToken) {
    if (process.env.NODE_ENV === 'production') {
      return {
        verified: false,
        domainVerified: false,
        misconfigured: true,
        error: 'Server is missing VERCEL_PROJECT_ID or VERCEL_AUTH_TOKEN.',
      }
    }
    return {
      verified: true,
      domainVerified: true,
      misconfigured: false,
      configuredBy: 'simulation',
    }
  }

  try {
    const query = teamQuery(teamId)
    const headers = { Authorization: `Bearer ${authToken}` }

    const [domainRes, configRes] = await Promise.all([
      fetch(`${VERCEL_API_URL}/v9/projects/${encodeURIComponent(projectId)}/domains/${encodeURIComponent(normalizedDomain)}${query}`, {
        headers,
        cache: 'no-store',
      }),
      fetch(`${VERCEL_API_URL}/v6/domains/${encodeURIComponent(normalizedDomain)}/config${query}`, {
        headers,
        cache: 'no-store',
      }),
    ])

    let domainData = await domainRes.json().catch(() => ({}))
    const configData = await configRes.json().catch(() => ({}))

    if (!domainRes.ok) {
      return {
        verified: false,
        domainVerified: false,
        misconfigured: true,
        error: domainData?.error?.message || 'Domain not found on Vercel project.',
      }
    }

    // If ownership isn't verified yet, trigger Vercel's verify endpoint to re-check TXT records
    if (!domainData.verified) {
      const verifyRes = await fetch(
        `${VERCEL_API_URL}/v9/projects/${encodeURIComponent(projectId)}/domains/${encodeURIComponent(normalizedDomain)}/verify${query}`,
        {
          method: 'POST',
          headers,
          cache: 'no-store',
        }
      )
      const verifyData = await verifyRes.json().catch(() => null)
      if (verifyRes.ok && verifyData) {
        domainData = verifyData
      }
    }

    const domainVerified = Boolean(domainData.verified)
    const misconfigured = configRes.ok ? Boolean(configData.misconfigured) : true
    const verification: VercelVerificationRecord[] | undefined = Array.isArray(domainData.verification)
      ? domainData.verification
      : undefined

    return {
      verified: domainVerified && !misconfigured,
      domainVerified,
      misconfigured,
      configuredBy: configData?.configuredBy ?? null,
      verification,
      error: domainData?.error?.message || configData?.error?.message,
    }
  } catch (err: any) {
    return {
      verified: false,
      domainVerified: false,
      misconfigured: true,
      error: err.message,
    }
  }
}

/**
 * Removes custom domain (and companion www. redirect if apex) from Vercel Project.
 */
export async function removeDomainFromVercel(domain: string): Promise<{ success: boolean; error?: string }> {
  const { projectId, authToken, teamId } = getVercelConfig()

  const normalizedDomain = cleanDomain(domain)
  if (!projectId || !authToken) {
    if (process.env.NODE_ENV === 'production') {
      return { success: false, error: 'Missing VERCEL_PROJECT_ID or VERCEL_AUTH_TOKEN.' }
    }
    return { success: true }
  }

  try {
    const query = teamQuery(teamId)
    const headers = { Authorization: `Bearer ${authToken}` }

    const deleteUrl = `${VERCEL_API_URL}/v9/projects/${encodeURIComponent(projectId)}/domains/${encodeURIComponent(normalizedDomain)}${query}`
    const response = await fetch(deleteUrl, { method: 'DELETE', headers })

    // Best-effort cleanup of companion www.<domain> so it doesn't consume project domain quota
    if (isApexDomain(normalizedDomain)) {
      const wwwDeleteUrl = `${VERCEL_API_URL}/v9/projects/${encodeURIComponent(projectId)}/domains/${encodeURIComponent(`www.${normalizedDomain}`)}${query}`
      await fetch(wwwDeleteUrl, { method: 'DELETE', headers }).catch(() => null)
    }

    if (!response.ok && response.status !== 404) {
      const data = await response.json().catch(() => ({}))
      return { success: false, error: data.error?.message || 'Failed to remove domain' }
    }

    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
