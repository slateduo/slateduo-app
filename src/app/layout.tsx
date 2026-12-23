import type { Metadata, Viewport } from 'next'
import { Spline_Sans, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Toaster as Sonner } from 'sonner'
import { ThemeProvider } from '../components/providers/theme-provider'
import { Providers } from './providers'
import { AuthProvider } from '@/components/providers/AuthProvider'
import { OfflineBanner } from '@/components/shared/OfflineBanner'
import { Analytics } from '@vercel/analytics/next'
import ClarityAnalytics from '@/components/analytics/ClarityAnalytics'
import Script from 'next/script'
import { site, canonicalPath } from '@/lib/site'
import { buildGlobalGraphJsonLd } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'

const splineSans = Spline_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-spline-sans' })
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'Slateduo',
    'Kaltrid Technologies',
    'autonomous business operations platform',
    'D2C storefront SaaS',
    'custom domain ecommerce India',
    '0% commission online store',
    'WhatsApp Smart Paste CRM',
    'Razorpay direct checkout',
    'Shiprocket order dispatch',
    'headless commerce API',
    'Kerala ecommerce SaaS',
    'GCC D2C storefront platform',
  ],
  authors: site.leadership.map((leader) => ({
    name: leader.name,
    url: canonicalPath('/about'),
  })),
  creator: site.legalParent,
  publisher: site.legalParent,
  alternates: {
    canonical: canonicalPath('/'),
  },
  verification: {
    google: site.googleSiteVerification,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: `${site.name} — Autonomous Business Operations Platform`,
    description: `${site.tagline} ${site.slogan}`,
    url: canonicalPath('/'),
    siteName: site.name,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — Autonomous Business Operations Platform`,
      },
    ],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@slateduo',
    title: `${site.name} — Autonomous Business Operations Platform`,
    description: site.tagline,
    images: [site.ogImage],
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/icons/icon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/icon-180x180.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#09090B',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ''

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const globalGraph = buildGlobalGraphJsonLd()

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {GA_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
        <JsonLd data={globalGraph} />
        <script
          id="force-update"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(registrations => {
                  for (let registration of registrations) {
                    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
                    if (isDev) {
                      registration.unregister();
                    }
                  }
                });
              }
            `,
          }}
        />

        {META_PIXEL_ID && (
          <>
            <Script
              id="fb-pixel"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod ?
                    n.callMethod.apply(n, arguments) : n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '${META_PIXEL_ID}');
                  fbq('track', 'PageView');
                `,
              }}
            />
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: 'none' }}
                src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        )}
      </head>
      <body className={`${splineSans.variable} ${inter.variable} ${jetbrainsMono.variable} ${splineSans.className}`}>
        <Providers>
          <AuthProvider>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
              <OfflineBanner />
              {children}
              <Analytics />
              <ClarityAnalytics />
              <Sonner
                position="top-right"
                richColors={false}
                expand={false}
                gap={8}
                toastOptions={{
                  classNames: {
                    toast: 'slateduo-toast',
                  },
                }}
              />
            </ThemeProvider>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}
