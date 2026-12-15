-- ============================================================================
-- SLATEDUO — INSTANT ROLE PERMISSIONS FIX (Fixes all 42501 permission denied)
-- Run once in Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Schema usage for Supabase API roles
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

-- 2. Full privileges for service_role (Signup Admin API, Sessions, Cron, Kaltrid Panel)
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO service_role;

-- 3. Table & sequence privileges for authenticated users (protected by RLS policies)
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated;

-- 4. Public storefront & lead privileges for anon role
GRANT SELECT ON
  public.subscription_plans,
  public.categories,
  public.product_options,
  public.product_variants,
  public.product_reviews,
  public.cms_sections,
  public.hero_banners,
  public.shipping_rates
TO anon;
GRANT INSERT ON
  public.product_reviews,
  public.store_analytics,
  public.landing_popup_leads
TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cart_sessions TO anon;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon;

-- 5. Keep hardened column-level grants on profiles & products for anon
--    (Protects PAN, GSTIN, wallet balance, API keys, and wholesale cost_price)
REVOKE ALL ON public.profiles FROM anon;
GRANT SELECT (
  id, full_name, business_name, business_address, avatar_url,
  shop_name, shop_slug, shop_logo_url, shop_banner_url, shop_status,
  shop_theme, shop_announcement, shop_description, whatsapp_number,
  upi_id, upi_name, upi_instructions, custom_domain,
  custom_domain_status, custom_domain_verified_at, store_mode,
  created_at, updated_at
) ON public.profiles TO anon;

REVOKE ALL ON public.products FROM anon;
GRANT SELECT (
  id, user_id, name, description, image_url, images, video_url, audio_url, category,
  selling_price, compare_at_price, badge, has_variants,
  stock_status, stock_quantity, low_stock_threshold, total_sold,
  sku, created_at, updated_at
) ON public.products TO anon;

-- 6. Default privileges so future tables never hit 42501
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON TABLES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT USAGE, SELECT ON SEQUENCES TO anon, authenticated, service_role;

-- 7. Backfill missing profile & free subscription for any user created before grants ran
INSERT INTO public.profiles (id, email, full_name, business_name, phone)
SELECT
  u.id,
  u.email,
  COALESCE(u.raw_user_meta_data->>'full_name', ''),
  COALESCE(NULLIF(u.raw_user_meta_data->>'business_name', ''), 'My Shop'),
  u.raw_user_meta_data->>'phone'
FROM auth.users u
LEFT JOIN public.profiles p ON p.id = u.id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.user_subscriptions (user_id, plan_id, status, current_period_start, current_period_end)
SELECT
  u.id,
  sp.id,
  'active',
  timezone('utc'::text, now()),
  timezone('utc'::text, now()) + interval '100 years'
FROM auth.users u
CROSS JOIN LATERAL (
  SELECT id FROM public.subscription_plans WHERE name = 'free' LIMIT 1
) sp
LEFT JOIN public.user_subscriptions us ON us.user_id = u.id
WHERE us.user_id IS NULL
ON CONFLICT (user_id) DO NOTHING;

-- 8. Reload PostgREST schema cache
NOTIFY pgrst, 'reload schema';
