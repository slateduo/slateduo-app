import { cn } from '@/lib/utils/cn'

interface SlateduoWordmarkProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  subtitle?: string
  inverted?: boolean
}

/**
 * Slateduo architectural monochrome wordmark — Porsche / Rolls-Royce / Shopify precision.
 * Pure monochrome: crisp obsidian black on light surfaces, pure white on dark surfaces.
 */
export function SlateduoWordmark({
  className,
  size = 'md',
  subtitle,
  inverted = false,
}: SlateduoWordmarkProps) {
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-[20px]'

  return (
    <span className={cn('inline-flex flex-col leading-none select-none', className)}>
      <span
        className={cn(
          'inline-flex items-baseline font-semibold tracking-[-0.04em]',
          textSize,
          inverted ? 'text-white' : 'text-[#09090B] dark:text-white'
        )}
      >
        <span>Slateduo</span>
      </span>
      {subtitle && (
        <span
          className={cn(
            'text-[11px] font-medium tracking-normal mt-0.5',
            inverted ? 'text-[#8E9599]' : 'text-muted-foreground'
          )}
        >
          {subtitle}
        </span>
      )}
    </span>
  )
}
