import { cache } from 'react'
import { createAdminClient } from '@/lib/supabase/admin'
import type { Profile } from '@/types'

/**
 * Deduplicated store profile fetch for storefront RSC renders.
 * Uses React.cache() so generateMetadata, layout.tsx, and page.tsx
 * share a single database query per render cycle instead of running 3 separate queries.
 */
export const getStoreProfile = cache(async (shopSlug: string): Promise<Profile | null> => {
  const supabase = await createAdminClient()
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('shop_slug', shopSlug)
    .single()

  if (!profile) return null

  // Strip sensitive credentials before passing storefront profile to public client components
  const sanitized = { ...profile } as any
  if (sanitized.shop_theme && typeof sanitized.shop_theme === 'object') {
    const {
      razorpayKeySecret: _secret,
      whatsappAccessTokenEncrypted: _waToken,
      whatsappPhoneNumberId: _waPhoneId,
      whatsappAiInstructions: _waInstr,
      ...safeTheme
    } = sanitized.shop_theme
    sanitized.shop_theme = safeTheme
  }
  delete sanitized.api_key_hash
  delete sanitized.pan_number

  return sanitized as Profile
})
