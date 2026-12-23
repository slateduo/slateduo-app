export interface ChangelogEntry {
  version: string
  date: string
  tag: string
  title: string
  summary: string
  highlights: string[]
}

export const changelogEntries: ChangelogEntry[] = [
  {
    version: 'v2.4',
    date: '2026-12-23',
    tag: 'SEO, GEO & Interactive UX',
    title: 'Interactive Architecture Storytelling, Regional Authority Hubs & Free Friction Calculator',
    summary:
      'Launched visual-first Before/After system storytelling, swipeable mobile rails, 11 regional commerce hubs (Kerala, GCC & USA), engineering insights, and a zero-login commission & friction calculator.',
    highlights: [
      'Interactive SystemShift toggle visually comparing fragmented DM workflows vs. Slateduo.',
      'Zero-login Operational Friction & Commission Savings Calculator at /tools/commerce-friction-calculator.',
      'Full Schema.org @graph knowledge graph, llms.txt / llms-full.txt AI Search specifications, and canonical www routing.',
    ],
  },
  {
    version: 'v2.3',
    date: '2026-12-16',
    tag: 'Realtime Operations',
    title: 'Harmonic New-Order Audio Chime, Instant Orders Tab Badge & Branded Email Polish',
    summary:
      'Upgraded real-time merchant notifications so incoming orders play a Web Audio harmonic chime, display a live unread count badge on Sidebar and MobileNav, and clear immediately on click.',
    highlights: [
      'Zero-file Web Audio API chime with automatic first-gesture browser unlock and header sound mute toggle.',
      'Visibility-aware fallback sync paired with Supabase Realtime WebSockets and cross-tab storage synchronization.',
      'Hardened Brevo transactional email templates with verified public PNG brand marks for Gmail light & dark mode.',
    ],
  },
  {
    version: 'v2.2',
    date: '2026-12-15',
    tag: 'Infrastructure & Domains',
    title: 'Automated Custom Domain Provisioning, Companion WWW Redirects & Live DNS Verification',
    summary:
      'Upgraded white-label domain onboarding to register apex + companion www 308 redirects automatically and verify live DNS configuration beyond basic ownership status.',
    highlights: [
      'Automatic apex vs. subdomain detection supporting multi-part TLDs (.co.in, .co.uk, .com.au).',
      'Live /v6/domains/{domain}/config verification checking misconfigured === false plus optional TXT verification cards.',
      'Hardened server-side Razorpay checkout configuration & HMAC-SHA256 signature verification for guest shoppers.',
    ],
  },
  {
    version: 'v2.1',
    date: '2026-12-14',
    tag: 'Design System',
    title: 'Obsidian & Alabaster Workspace Redesign + Split-Slate Brand Identity',
    summary:
      'Refined the seller dashboard and public storefront experience with crisp Apple-grade typography, subtle champagne accents, smooth skeleton states, and the Split-Slate Square visual identity.',
    highlights: [
      'Unified Split-Slate Square vector logo across navigation, storefronts, favicons, PWA icons, and emails.',
      'Streamlined global Cmd+K search, executive header breadcrumb, and smooth page entry transitions.',
      'Column-level PostgreSQL security hardening shielding wholesale costs and gateway credentials from anonymous storefront roles.',
    ],
  },
]
