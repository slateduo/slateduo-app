import { Skeleton } from '@/components/ui/skeleton'

/**
 * Dashboard Workspace Loading — Smooth 2026 Linear/Apple Shimmer Skeleton + Top Champagne Rail.
 * Zero jarring blank screens or generic blue spinners.
 */
export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Whisper-thin gleaming top progress rail */}
      <div className="slateduo-top-rail" />

      {/* Executive Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2.5">
          <Skeleton className="h-3 w-32 rounded-full" />
          <Skeleton className="h-8 w-64 rounded-xl" />
          <Skeleton className="h-3.5 w-80 max-w-full rounded-lg" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-28 rounded-full" />
          <Skeleton className="h-9 w-28 rounded-full" />
        </div>
      </div>

      {/* Storefront Live Strip Skeleton */}
      <div className="slateduo-card p-4 sm:px-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Skeleton className="h-10 w-10 rounded-xl shrink-0" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-36 rounded-lg" />
            <Skeleton className="h-3 w-52 rounded-md" />
          </div>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Skeleton className="h-9 flex-1 md:w-24 rounded-full" />
          <Skeleton className="h-9 flex-1 md:w-20 rounded-full" />
          <Skeleton className="h-9 flex-1 md:w-28 rounded-full" />
        </div>
      </div>

      {/* 4-Metric Executive KPI Strip Skeleton */}
      <div className="grid gap-3.5 sm:gap-4 grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="slateduo-card p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <Skeleton className="h-3.5 w-24 rounded-md" />
              <Skeleton className="h-8 w-8 rounded-xl" />
            </div>
            <Skeleton className="h-7 w-28 rounded-lg" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-14 rounded-full" />
              <Skeleton className="h-3 w-16 rounded-md hidden sm:block" />
            </div>
          </div>
        ))}
      </div>

      {/* Primary Visual Row: Revenue Chart (4) + Recent Orders (3) */}
      <div className="grid gap-4 lg:grid-cols-7">
        <div className="slateduo-card lg:col-span-4 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-36 rounded-lg" />
              <Skeleton className="h-3 w-28 rounded-md" />
            </div>
            <Skeleton className="h-7 w-16 rounded-full" />
          </div>
          <Skeleton className="h-[240px] w-full rounded-2xl" />
        </div>

        <div className="slateduo-card lg:col-span-3 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-28 rounded-lg" />
              <Skeleton className="h-3 w-36 rounded-md" />
            </div>
            <Skeleton className="h-7 w-12 rounded-full" />
          </div>
          <div className="space-y-3.5 pt-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between gap-3 py-1">
                <div className="space-y-1.5 flex-1">
                  <Skeleton className="h-3.5 w-32 rounded-md" />
                  <Skeleton className="h-3 w-44 rounded-md" />
                </div>
                <div className="space-y-1.5 flex flex-col items-end">
                  <Skeleton className="h-3.5 w-16 rounded-md" />
                  <Skeleton className="h-2.5 w-12 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3-Column Operations Row Skeleton */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="slateduo-card p-5 sm:p-6 h-[240px] space-y-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-28 rounded-lg" />
              <Skeleton className="h-3 w-40 rounded-md" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Skeleton className="h-20 rounded-xl" />
              <Skeleton className="h-20 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
