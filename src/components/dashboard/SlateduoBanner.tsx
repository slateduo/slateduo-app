import { Button } from '@/components/ui/button'
import Link from 'next/link'

import { cn } from '@/lib/utils'

interface SlateduoBannerProps {
    className?: string
    title?: string
    description?: string
    variant?: 'purple' | 'blue' | 'orange'
}

export function SlateduoBanner({
    className,
    title = "Slateduo Growth Pro",
    description = "Unlock custom domain, unlimited orders, 1-click Shiprocket, and priority support.",
    variant = 'purple'
}: SlateduoBannerProps) {

    const gradients = {
        purple: "from-[#09090B] via-[#141619] to-[#050708] border border-white/10",
        blue: "from-[#09090B] via-[#18181B] to-[#09090B] border border-white/10",
        orange: "from-[#111315] via-[#1C1F24] to-[#09090B] border border-white/10"
    }

    return (
        <div className={cn(
            "relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0F0E0D] via-[#171512] to-[#08080A] border border-[#DFC191]/20 p-4 text-white shadow-sm group",
            className
        )}>
            <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#DFC191]/15 blur-2xl" />

            <div className="relative z-10 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DFC191]" />
                    <h3 className="font-semibold text-[13px] tracking-[-0.01em] text-[#F8F5EE]">{title}</h3>
                </div>

                <p className="text-[11.5px] leading-relaxed text-[#A3A09A] line-clamp-2">
                    {description}
                </p>

                <Button
                    size="sm"
                    className="mt-1.5 w-full h-8 rounded-full text-xs font-semibold border-0 bg-gradient-to-r from-[#F8EAD0] via-[#DFC191] to-[#C9A66E] text-[#09090B] hover:brightness-105 transition-all"
                    asChild
                >
                    <Link href="/billing">
                        Upgrade Plan
                    </Link>
                </Button>
            </div>
        </div>
    )
}
