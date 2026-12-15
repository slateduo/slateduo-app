'use client'

import React from 'react'

type SilkVariant = 'hero' | 'arc' | 'waves' | 'subtle' | 'banner'

interface LuxurySilkBackdropProps {
  variant?: SilkVariant
  className?: string
}

export function LuxurySilkBackdrop({ variant = 'hero', className = '' }: LuxurySilkBackdropProps) {
  if (variant === 'hero') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`} aria-hidden="true">
        {/* Warm studio ambient falloff behind right showcase */}
        <div
          className="absolute -top-24 right-[-10%] w-[780px] h-[680px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(212, 180, 131, 0.22) 0%, rgba(168, 133, 84, 0.08) 38%, rgba(6, 6, 8, 0) 72%)',
          }}
        />
        {/* Sweeping diagonal champagne silk ribbon */}
        <svg
          className="absolute inset-0 w-full h-full opacity-95"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroSilkMain" x1="15%" y1="100%" x2="96%" y2="0%">
              <stop offset="0%" stopColor="#060608" stopOpacity="0" />
              <stop offset="35%" stopColor="#8A6E47" stopOpacity="0.18" />
              <stop offset="68%" stopColor="#DFC191" stopOpacity="0.45" />
              <stop offset="88%" stopColor="#F8EAD0" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#D4B483" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="heroSilkSheen" x1="25%" y1="90%" x2="100%" y2="10%">
              <stop offset="0%" stopColor="#D4B483" stopOpacity="0" />
              <stop offset="55%" stopColor="#F5E4C3" stopOpacity="0.55" />
              <stop offset="85%" stopColor="#FFF7E8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#D4B483" stopOpacity="0" />
            </linearGradient>
            <filter id="heroBlurSoft" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>
          {/* Soft satin glow sweep */}
          <path
            d="M 180 860 C 520 680, 880 420, 1140 160 C 1260 40, 1370 -20, 1500 -40 L 1520 80 C 1350 180, 1120 430, 820 640 C 620 780, 420 840, 260 880 Z"
            fill="url(#heroSilkMain)"
            filter="url(#heroBlurSoft)"
          />
          {/* Razor-sharp champagne rim light */}
          <path
            d="M 260 840 C 610 660, 940 390, 1210 120 C 1300 32, 1390 -10, 1470 -24"
            stroke="url(#heroSilkSheen)"
            strokeWidth="2.2"
          />
          <path
            d="M 420 850 C 750 690, 1060 470, 1340 220 C 1410 155, 1460 115, 1500 95"
            stroke="url(#heroSilkSheen)"
            strokeWidth="1.1"
            strokeOpacity="0.45"
          />
        </svg>
        {/* Bottom soft vignette */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060608] to-transparent" />
      </div>
    )
  }

  if (variant === 'arc') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`} aria-hidden="true">
        <div
          className="absolute top-12 right-[-6%] w-[680px] h-[520px] rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(223, 193, 145, 0.22) 0%, rgba(164, 129, 80, 0.06) 45%, rgba(6, 6, 8, 0) 75%)',
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="arcSilkStroke" x1="10%" y1="90%" x2="98%" y2="8%">
              <stop offset="0%" stopColor="#D4B483" stopOpacity="0" />
              <stop offset="48%" stopColor="#DFC191" stopOpacity="0.22" />
              <stop offset="78%" stopColor="#F8EAD0" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="arcSilkFill" x1="20%" y1="95%" x2="95%" y2="10%">
              <stop offset="0%" stopColor="#060608" stopOpacity="0" />
              <stop offset="65%" stopColor="#C49E66" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F5E4C3" stopOpacity="0.34" />
            </linearGradient>
            <filter id="arcSoftBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>
          {/* Sweeping luminous silk ribbon behind bento grid */}
          <path
            d="M 480 860 C 820 710, 1090 470, 1280 220 C 1350 125, 1410 70, 1470 40 L 1490 140 C 1350 280, 1130 550, 760 760 C 640 825, 540 865, 460 890 Z"
            fill="url(#arcSilkFill)"
            filter="url(#arcSoftBlur)"
          />
          <path
            d="M 520 845 C 860 695, 1130 455, 1320 205 C 1380 125, 1425 75, 1470 50"
            stroke="url(#arcSilkStroke)"
            strokeWidth="2"
          />
          {/* Subtle counter-wave near bottom */}
          <path
            d="M -60 760 C 320 690, 680 790, 1080 710 C 1270 672, 1390 610, 1500 560"
            stroke="url(#arcSilkStroke)"
            strokeWidth="1.1"
            strokeOpacity="0.35"
          />
        </svg>
      </div>
    )
  }

  if (variant === 'waves' || variant === 'banner') {
    const isBanner = variant === 'banner'
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`} aria-hidden="true">
        <div
          className={`absolute left-1/2 -translate-x-1/2 ${isBanner ? 'bottom-[-40%] w-[900px] h-[340px]' : 'top-1/2 -translate-y-1/2 w-[960px] h-[540px]'} rounded-full opacity-50`}
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(212, 180, 131, 0.22) 0%, rgba(164, 129, 80, 0.07) 48%, rgba(6, 6, 8, 0) 75%)',
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 640"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`waveGrad1-${variant}`} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#C49E66" stopOpacity="0.06" />
              <stop offset="32%" stopColor="#DFC191" stopOpacity="0.48" />
              <stop offset="68%" stopColor="#F8EAD0" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#C49E66" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id={`waveFill-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1A1510" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#B8935E" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0A0908" stopOpacity="0.08" />
            </linearGradient>
            <filter id={`waveBlur-${variant}`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation={isBanner ? '14' : '22'} />
            </filter>
          </defs>
          {/* Flowing draped silk ribbon 1 */}
          <path
            d="M -80 420 C 260 270, 560 470, 920 320 C 1160 220, 1340 260, 1520 180 L 1520 340 C 1300 410, 1080 390, 820 490 C 500 610, 210 470, -80 540 Z"
            fill={`url(#waveFill-${variant})`}
            filter={`url(#waveBlur-${variant})`}
          />
          {/* Crisp champagne silk highlights */}
          <path
            d="M -60 430 C 280 280, 580 475, 940 325 C 1170 230, 1340 265, 1510 190"
            stroke={`url(#waveGrad1-${variant})`}
            strokeWidth="1.8"
          />
          <path
            d="M -60 190 C 290 60, 620 240, 980 120 C 1200 48, 1360 85, 1510 40"
            stroke={`url(#waveGrad1-${variant})`}
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          <path
            d="M -60 540 C 310 430, 660 585, 1040 465 C 1250 400, 1380 435, 1510 385"
            stroke={`url(#waveGrad1-${variant})`}
            strokeWidth="1.1"
            strokeOpacity="0.4"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`} aria-hidden="true">
      <div
        className="absolute top-1/4 left-[-8%] w-[620px] h-[520px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(212, 180, 131, 0.16) 0%, rgba(164, 129, 80, 0.04) 45%, rgba(6, 6, 8, 0) 75%)',
        }}
      />
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="subtleSilk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFC191" stopOpacity="0" />
            <stop offset="50%" stopColor="#DFC191" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#DFC191" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -80 260 C 340 120, 740 380, 1140 200 C 1290 130, 1410 140, 1520 110"
          stroke="url(#subtleSilk)"
          strokeWidth="1.4"
        />
        <path
          d="M -80 680 C 360 560, 800 780, 1220 590 C 1340 535, 1430 545, 1520 515"
          stroke="url(#subtleSilk)"
          strokeWidth="1.1"
          strokeOpacity="0.6"
        />
      </svg>
    </div>
  )
}
