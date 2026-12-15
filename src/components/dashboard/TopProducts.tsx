
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, TrendingUp, TrendingDown } from 'lucide-react'
// import { getTopProducts, type TopProduct } from '@/app/dashboard/action'

export function TopProductsCard({ topProducts }: { topProducts: import('@/app/(dashboard)/dashboard/action').TopProduct[] }) {
  return (
    <Card className="slateduo-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-[15px] font-semibold tracking-[-0.02em]">Top Selling Products</CardTitle>
        <CardDescription className="text-xs">Best performers this month</CardDescription>
      </CardHeader>
      <CardContent>
        {topProducts.length > 0 ? (
          <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {topProducts.map((product, index) => (
              <TopProductItem
                key={product.id}
                rank={index + 1}
                name={product.name}
                sold={product.sold}
                revenue={`₹${product.revenue.toLocaleString('en-IN')}`}
                profit={`₹${product.profit.toLocaleString('en-IN')}`}
                trend={product.trend}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-muted-foreground">
            <div className="w-11 h-11 rounded-2xl bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center mx-auto mb-3">
              <Package className="h-5 w-5 text-muted-foreground/70" />
            </div>
            <p className="text-sm font-medium text-foreground">No product sales yet</p>
            <p className="text-xs text-muted-foreground mt-1">Sales leaderboard will appear here once orders come in.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function TopProductItem({
  rank,
  name,
  sold,
  revenue,
  profit,
  trend,
}: {
  rank: number
  name: string
  sold: number
  revenue: string
  profit: string
  trend: 'up' | 'down'
}) {
  return (
    <div className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black/[0.04] dark:bg-[#DFC191]/10 border border-black/[0.06] dark:border-[#DFC191]/20 text-xs font-semibold tabular-nums text-foreground dark:text-[#DFC191] shrink-0">
        0{rank}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] font-semibold tracking-[-0.01em] text-foreground truncate">{name}</p>
          <span className="text-[13px] font-semibold tabular-nums text-foreground shrink-0">{revenue}</span>
        </div>
        <div className="flex items-center justify-between gap-3 mt-0.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="tabular-nums">{sold} sold</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium tabular-nums">Profit {profit}</span>
          </div>
          {trend === 'up' ? (
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-rose-500 shrink-0" />
          )}
        </div>
      </div>
    </div>
  )
}