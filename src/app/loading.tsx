import Image from 'next/image'

/**
 * Root App Loader — Branded minimal Apple/Linear breathing emblem + top champagne rail.
 */
export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060608] text-white">
      <div className="slateduo-top-rail" />

      <div className="relative flex flex-col items-center gap-5">
        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-4 rounded-full bg-[#DFC191]/15 blur-2xl animate-pulse" />
          <div className="relative w-14 h-14 rounded-2xl bg-[#0C0C0F] border border-white/[0.10] shadow-2xl flex items-center justify-center slateduo-breathe">
            <Image
              src="/logo-mark.svg"
              alt="Slateduo"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
              priority
            />
          </div>
        </div>

        <div className="w-28 h-[2px] rounded-full bg-white/[0.08] overflow-hidden relative">
          <div
            className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#DFC191] to-transparent"
            style={{ animation: 'slateduo-top-progress 1.3s cubic-bezier(0.4, 0, 0.2, 1) infinite' }}
          />
        </div>
      </div>
    </div>
  )
}
