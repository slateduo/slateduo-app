# MASTER ANTIGRAVITY PROMPT — COMPLETE REBRAND OF COPIED REPO TO SLATEDUO

> **How to use:** Copy your project folder (e.g., `d:\WORKS\slateduo-production`), open that **copied folder** in Antigravity, start a new chat, and paste the entire prompt below.

---

```markdown
# COMPLETE PRODUCTION REBRAND TASK: SLATEDUO → SLATEDUO

You are acting as a Senior Full-Stack Next.js Architect, Brand UI/UX Engineer, and Release Guardian.

This workspace is a **freshly copied clone** of our production SaaS codebase (`Slateduo`). We are officially launching it as a **completely separate standalone brand and product called `Slateduo`**.

Your mission is to perform a **100% thorough, production-safe, zero-bug rebrand** of the entire codebase — brand name, copy, domains, emails, color theme, SVG logo/icons, SEO metadata, PWA manifest, analytics safety, `.env.example`, and build verification — **without breaking ANY existing business logic, API routes, Supabase queries, Razorpay billing, or Shiprocket shipping functionality.**

---

## 1. OFFICIAL SLATEDUO BRAND IDENTITY (SINGLE SOURCE OF TRUTH)

- **Official Brand Name:** `Slateduo` *(always exact casing: capital `S`, lowercase `lateduo` — never `SlateDuo`, never `Slate Duo`)*
- **Primary Domains:**
  - Main Website / App URL: `https://slateduo.com`
  - India / Free Subdomain Root: `slateduo.com` *(free seller stores: `<shop-slug>.slateduo.com` or `slateduo.com/store/<shop-slug>`)*
  - Secondary App Domain: `https://slateduo.com`
- **Official Contact Emails:**
  - General / Support: `hello@slateduo.com` / `support@slateduo.com`
  - Fallback shipping customer email (where placeholder is needed): `customer@slateduo.com`
- **Brand Meaning:** `Set` (set up your business once) + `Duo` (two partners acting as one — **You** bring the customers, **Slateduo** runs the business 24/7).
- **Master Tagline:** `You bring the customers. Slateduo runs the business.`
- **Secondary Action Tagline:** `Start with a clean slate. Run as a Duo.`
- **Short SaaS Tagline:** `Less operating. More growing.`
- **Category Positioning:** `Autonomous Business Operations Platform` — NOT "reseller CRM" or "only for resellers". Replace limiting wording like *"resellers"* / *"reselling business"* in user-facing marketing, hero, about, FAQ, email templates, and onboarding copy with broader modern wording like *"online sellers, D2C brands, boutiques, and growing businesses"* (while keeping internal database keys untouched!).

---

## 2. OFFICIAL SLATEDUO SILICON VALLEY COLOR THEME & VISUAL SYSTEM

Upgrade the entire color system in `src/app/globals.css`, Tailwind styles, buttons, gradients, focus rings, badges, and landing page sections from the old generic blue to **Slateduo's Silicon Valley palette** (Linear / Stripe / Vercel polish):

- **Primary Dark (Midnight Slate):** `#090D16` → HSL `222 49% 6%` *(dark mode background, crisp dark headers, high-contrast brand surfaces)*
- **Primary Brand Accent (Electric Indigo — Founder/Growth):** `#4F46E5` → HSL `243 75% 59%` *(update `--primary`, `--ring`, primary CTAs, active nav highlights)*
- **Secondary Accent (Signal Mint — Autopilot/Live/Profit):** `#10B981` → HSL `160 84% 39%` *(live automation badges, paid/success pills, active toggles, dual-tone brand gradients `from-indigo-600 to-emerald-500`)*
- **Light Surface (Crisp Snow):** `#F8FAFC` → HSL `210 40% 98%`
- **Body / Muted Slate:** `#475569`
- **Visual Logo Mark (Interlocking Duo-S):**
  - Create a clean, flat, precision geometric SVG logo (`public/logo.svg` and inline React `<SlateduoLogo />` component if appropriate) depicting the **Interlocking Duo-S**: two symmetrical rounded geometric halves — Electric Indigo `#4F46E5` and Signal Mint `#10B981` — interlocking to form a modern `S`, paired cleanly with bold `Slateduo` wordmark.
  - Also check `docs/brand-assets/` (if copied over) for visual reference (`slateduo-logo-concepts.jpg`, `slateduo-app-icon-identity.jpg`, `slateduo-product-mockup.jpg`).
  - Regenerate or cleanly replace `public/favicon.ico`, `public/logo.svg`, `public/icons/icon-16x16.png`, `public/icons/icon-32x32.png`, `public/icons/icon-180x180.png`, `public/icons/icon-192x192.png`, `public/icons/icon-512x512.png`, and `public/og-image.png` using Node/Sharp (already installed in `devDependencies`!) from the new crisp Slateduo SVG icon so EVERY browser tab, PWA install icon, and WhatsApp/OpenGraph link preview shows **Slateduo** instead of Slateduo!

---

## 3. MANDATORY TECHNICAL & FILE-BY-FILE REBRAND CHECKLIST

Work systematically through ALL of these areas — do NOT skip any:

### A. Core Config, Package, SEO, Robots & PWA
1. `package.json`: Change `"name"` from `"slateduo"` to `"slateduo"`.
2. `src/config/site.ts`: Update `name: "Slateduo"`, description, and remove placeholder shadcn links (`https://slateduo.com`).
3. `src/middleware.ts`: Change fallback `rootDomain` on line 37 from `'slateduo.in'` to `'slateduo.com'` (keep `process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'slateduo.com'`). Do NOT alter the subdomain/custom-domain routing logic or reserved paths.
4. `next.config.js`: Review `publicExcludes` (update or keep clean if `slateduo-demo-audio.mp3` is renamed/removed) and keep all security headers intact.
5. `next-sitemap.config.js`: Change fallback `siteUrl` from `'https://slateduo.in'` to `'https://slateduo.com'`.
6. `public/robots.txt`: Update `Host: https://slateduo.com` and `Sitemap: https://slateduo.com/sitemap.xml` (keep all `Disallow` security rules intact!).
7. `public/manifest.json`: Update `name: "Slateduo — Autonomous Business Operations"`, `short_name: "Slateduo"`, `theme_color: "#090D16"`, `background_color: "#090D16"`, and Slateduo description.
8. **Delete stale generated build/PWA cache files** so old Slateduo assets are never served: remove `public/sw.js`, `public/workbox-*.js`, `public/sitemap.xml`, `public/sitemap-0.xml`, `tsconfig.tsbuildinfo`, and root leftover scratch files (`my_hero.tsx`, `remote_hero.tsx`, `debug_storage.mjs`) if unused.

### B. Analytics Leak Fix (CRITICAL!)
9. `src/components/analytics/ClarityAnalytics.tsx`: **REMOVE the hardcoded `CLARITY_PROJECT_ID = 'yrh5xy4itw'`** (that belongs to Slateduo!). Change it to read `process.env.NEXT_PUBLIC_CLARITY_ID` and cleanly skip initialization if `NEXT_PUBLIC_CLARITY_ID` is not set!

### C. Global Metadata, Hardcoded Domains, Emails & All UI References
10. Scan the **entire `src/` folder** for every occurrence of:
    - `Slateduo`, `slateduo`, `Slateduo`, `slateduo`
    - `slateduo.in`, `slateduo.com`, `hello@slateduo.com`
11. Update every single one cleanly to **Slateduo**, `slateduo.com`, and `hello@slateduo.com`, specifically verifying:
    - `src/app/layout.tsx` (all OpenGraph, Twitter cards, JSON-LD Organization/WebSite schemas, titles, canonical URLs)
    - `src/lib/mail/templates.ts` (all 30+ email template references, brand headers, footers, indigo/mint accent colors, `hello@slateduo.com`, `slateduo.com` links!)
    - `src/app/privacy-policy/page.tsx`, `src/app/terms-and-conditions/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`
    - `src/components/landing/*` (Hero, Navbar, Footer, FAQSection, Features, Pricing, Testimonials, CTA — align messaging with *"You bring the customers. Slateduo runs the business."* and Indigo + Mint palette!)
    - `src/components/demo/AnimatedDemoModal.tsx`
    - `src/components/dashboard/SlateduoBanner.tsx` (rebrand copy/UI cleanly — if renaming component, update all imports safely!)
    - `src/components/dashboard/StoreLiveBanner.tsx`, `src/components/settings/ShopSettingsForm.tsx`, `src/components/settings/CustomWebsiteRequestCard.tsx`
    - `src/app/onboarding/page.tsx` (update `https://slateduo.in/store/` previews to `slateduo.com`)
    - `src/app/p/[id]/page.tsx` & `src/app/p/[id]/[imgIndex]/page.tsx` (update fallback host from `www.slateduo.in` to `slateduo.com`)
    - `src/app/(dashboard)/orders/shipping-actions.ts` (update fallback email `customer@slateduo.in` → `customer@slateduo.com`)
    - `src/app/api/enquiries/route.ts` (update fallback `businessName: 'Slateduo'` → `'Slateduo'`)
    - `src/lib/services/shipping/shiprocket.ts` (update brand comment/fallback strings if any)
    - `src/config/pricing.ts` (update display names & descriptions to match Slateduo Starter / Slateduo Booster / Slateduo Growth Pro / Slateduo Autopilot AI — **KEEP internal keys `free`, `beginner`, `professional`, `business` UNCHANGED** so they match `subscription_plans.name` in `SLATEDUO_MASTER_SCHEMA.sql`!)

### D. Complete `.env.example` Update (All 30 Variables)
12. Rewrite `.env.example` cleanly with ALL 30 environment variables actually used by the codebase (with clear comments and dummy placeholders — NEVER touch or overwrite `.env.local`!):
    - Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
    - Slateduo App & Routing: `NEXT_PUBLIC_APP_URL=https://slateduo.com`, `NEXT_PUBLIC_ROOT_DOMAIN=slateduo.com`, `NEXT_PUBLIC_APP_NAME=Slateduo`
    - Vercel Custom Domains: `VERCEL_AUTH_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID`
    - Security & Cron: `ENCRYPTION_SECRET`, `CRON_SECRET`
    - Admin Panel: `KALTRID_USERNAME`, `KALTRID_PASSWORD_HASH`, `KALTRID_SESSION_SECRET`
    - Razorpay: `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
    - SMTP Email: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM="Slateduo <hello@slateduo.com>"`, `SMTP_DAILY_LIMIT`
    - Cloudinary: `CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
    - Analytics: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`

---

## 4. STRICT SAFETY GUARDRAILS (DO NOT BREAK THESE!)

1. **DO NOT modify or break `/kaltrid-panel` route paths, `src/lib/kaltrid-auth.ts` auth mechanism, or `KALTRID_*` env var names.** You may update visible display text inside the admin panel from "Slateduo" → "Slateduo" (e.g., store preview copy URL `https://slateduo.com/store/...`), but keep the `/kaltrid-panel` folder path, cookie/auth logic, and `noindex` headers 100% working.
2. **DO NOT rename any Supabase table names, column names, RPC function names, or `subscription_plans.name` keys (`free`, `beginner`, `professional`, `business`).** This codebase must stay 100% compatible with `supabase/SLATEDUO_MASTER_SCHEMA.sql`.
3. **DO NOT overwrite or delete `.env.local`**, and **DO NOT run `git push`** (remind me to check `git remote -v` and point `origin` to my new Slateduo GitHub repo first!).
4. **DO NOT break Shiprocket integration, Sandbox mode, Custom Domain Vercel API, Razorpay checkout, Headless APIs (`/api/v1/headless/*`), or PDF invoice generation.**

---

## 5. MANDATORY FINAL VERIFICATION BEFORE FINISHING

Before giving your final summary, you MUST run and pass ALL of the following:
1. **Zero-Leak Grep Audit:** Search `src/` and `public/` for `slateduo|Slateduo|slateduo|yrh5xy4itw` and confirm **0 remaining user-facing leaks**.
2. **Type Check:** Run `npm run type-check` and confirm **0 TypeScript errors**.
3. **Production Build:** Run `npm run build` and confirm **build succeeds cleanly** (including `next-sitemap` postbuild).
4. **Git Remote Check:** Run `git remote -v` and remind me if `origin` still points to the old Slateduo repository so I can switch it to my new Slateduo repo before committing.

Deliver a concise final report listing every updated area, the exact color tokens applied, verification results, and the exact `.env.local` values I need to fill in.
```
