'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Zap } from 'lucide-react'

type UnlockProBannerProps = {
  onUpgradeClick: () => void
}

export function UnlockProBanner({ onUpgradeClick }: UnlockProBannerProps) {
  return (
    <Card className="rounded-2xl border border-border bg-card shadow-xs overflow-hidden">
      <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-sm">
            <Zap className="h-6 w-6 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Unlock more with Pro</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              Get unlimited orders, advanced analytics, custom domain and more.
            </p>
          </div>
        </div>

        <Button
          onClick={onUpgradeClick}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6 py-2.5 shadow-sm transition-all whitespace-nowrap"
        >
          Upgrade to Pro
        </Button>
      </CardContent>
    </Card>
  )
}
