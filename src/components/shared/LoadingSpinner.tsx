import { IosSpinner } from '@/components/ui/ios-spinner'

// Shared inline spinner — inherits dark/light mode from context
export function LoadingSpinner({
  size = 'md',
  className,
}: {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  return (
    <IosSpinner
      size={size}
      className={className ?? 'text-[#09090B] dark:text-[#DFC191]'}
    />
  )
}