-- ============================================================================
-- SLATEDUO — COMPLETE MASTER SUPABASE DATABASE SCHEMA (SINGLE COPY-PASTE FILE)
-- ============================================================================
-- Brand:       Slateduo (slateduo.com)
-- Purpose:     1-Paste complete database bootstrap for a brand-new Slateduo
--              Supabase project. Includes ALL 37 tables, ALL indexes,
--              ALL 25 functions & RPCs, ALL 18 triggers, hardened RLS +
--              column-level storefront security, Storage buckets & policies,
--              and required Slateduo subscription plan seed rows.
-- Safe to run: Idempotent (uses IF NOT EXISTS / CREATE OR REPLACE /
--              DROP ... IF EXISTS / ON CONFLICT DO NOTHING).
-- How to use:  Open your new Slateduo Supabase Dashboard -> SQL Editor ->
--              New Query -> Paste this entire file -> Click Run.
-- ============================================================================

-- ============================================================================
-- SECTION 1: EXTENSIONS & SEQUENCES
-- ============================================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA extensions;

CREATE SEQUENCE IF NOT EXISTS public.order_number_seq;
CREATE SEQUENCE IF NOT EXISTS public.orders_order_number_seq;

-- ============================================================================
-- SECTION 2: CORE & FEATURE TABLES (DEPENDENCY-ORDERED — ALL 37 TABLES)
-- ============================================================================

-- 2.1 Subscription Plans (MUST exist before profiles/subscriptions)
CREATE TABLE IF NOT EXISTS public.subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL UNIQUE,
  display_name VARCHAR(100) NOT NULL,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  offer_price NUMERIC,
  currency VARCHAR(3) DEFAULT 'INR',
  billing_period VARCHAR(20) DEFAULT 'monthly',
  order_limit INTEGER,
  tag_line TEXT,
  features JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2.2 Profiles (Seller / Brand Accounts)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  business_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  email TEXT,
  email_verified BOOLEAN DEFAULT false,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),

  -- Business & Compliance Details (protected from public anon via column grants)
  gstin TEXT CHECK (gstin IS NULL OR gstin ~ '^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$'),
  pan_number TEXT CHECK (pan_number IS NULL OR pan_number ~ '^[A-Z]{5}[0-9]{4}[A-Z]{1}$'),
  business_address TEXT,
  business_phone TEXT,
  business_email TEXT,
  business_website TEXT,

  -- Onboarding Metadata
  business_type TEXT,
  business_categories TEXT[],
  store_slug TEXT,
  product_count_range TEXT,
  onboarding_completed BOOLEAN DEFAULT false,
  onboarding_step INTEGER DEFAULT 1,

  -- Public Storefront & Branding
  shop_name VARCHAR(255),
  shop_slug TEXT UNIQUE,
  shop_status VARCHAR(20) DEFAULT 'open' CHECK (shop_status IN ('open', 'closed', 'paused', 'active')),
  shop_logo_url TEXT,
  shop_banner_url TEXT,
  shop_theme JSONB DEFAULT '{"primaryColor": "#4f46e5", "font": "Inter"}'::jsonb,
  shop_description TEXT,
  shop_announcement TEXT,
  whatsapp_number VARCHAR(20),

  -- Direct UPI / GPay Details
  upi_id VARCHAR(100),
  upi_name VARCHAR(255),
  upi_instructions TEXT,

  -- White-Label Custom Domain & Headless Commerce
  custom_domain VARCHAR(255) UNIQUE,
  custom_domain_status VARCHAR(50) DEFAULT 'pending',
  custom_domain_verified_at TIMESTAMPTZ,
  store_mode TEXT DEFAULT 'standard',
  api_key_hash TEXT,
  api_key_prefix TEXT,
  connected_domain TEXT,
  headless_updated_at TIMESTAMPTZ,

  -- Plan Limits & Stats
  plan VARCHAR(20) DEFAULT 'free' CHECK (plan IN ('free', 'starter', 'beginner', 'pro', 'professional', 'advanced', 'business')),
  plan_order_limit INTEGER DEFAULT 30,
  plan_product_limit INTEGER DEFAULT 20,
  total_orders INTEGER DEFAULT 0,

  -- Wallet & Referral System
  referral_code TEXT UNIQUE,
  wallet_balance NUMERIC NOT NULL DEFAULT 0,
  is_referral_rewarded BOOLEAN NOT NULL DEFAULT false,
  referral_processed_at TIMESTAMPTZ,
  referral_bonus_amount NUMERIC DEFAULT 0,
  welcome_shown BOOLEAN DEFAULT false,

  -- Email Reminder Tracking
  subscription_reminder_7d_sent_at TIMESTAMPTZ,
  subscription_reminder_3d_sent_at TIMESTAMPTZ,
  subscription_reminder_1d_sent_at TIMESTAMPTZ,

  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- 2.3 User Subscriptions
CREATE TABLE IF NOT EXISTS public.user_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES public.subscription_plans(id),
  status VARCHAR(20) DEFAULT 'active',
  razorpay_subscription_id VARCHAR(100) UNIQUE,
  razorpay_customer_id VARCHAR(100),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT false,
  expiry_notified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2.4 Usage Tracking
CREATE TABLE IF NOT EXISTS public.usage_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  resource_type VARCHAR(50) NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  UNIQUE (user_id, resource_type, period_start)
);

-- 2.5 Payment Transactions
CREATE TABLE IF NOT EXISTS public.payment_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES public.user_subscriptions(id) ON DELETE SET NULL,
  razorpay_payment_id VARCHAR(100) UNIQUE,
  razorpay_order_id VARCHAR(100),
  razorpay_signature VARCHAR(255),
  amount NUMERIC(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'INR',
  status VARCHAR(20) DEFAULT 'pending',
  payment_method VARCHAR(50),
  error_message TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- 2.6 Subscription Invoices
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES public.user_subscriptions(id) ON DELETE SET NULL,
  amount NUMERIC(10,2) NOT NULL,
  currency TEXT DEFAULT 'INR',
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'cancelled')),
  billing_reason TEXT,
  invoice_pdf_url TEXT,
  period_start TIMESTAMPTZ,
  period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.7 Customers
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,
  notes TEXT,
  total_orders INTEGER DEFAULT 0,
  total_spent NUMERIC(10,2) DEFAULT 0,
  last_order_date TIMESTAMPTZ,
  is_deleted BOOLEAN DEFAULT false,
  deleted_at TIMESTAMP WITHOUT TIME ZONE,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  UNIQUE (user_id, phone)
);

-- 2.8 Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  UNIQUE (user_id, name)
);

-- 2.9 Products
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  images TEXT[] DEFAULT '{}'::text[],
  video_url TEXT,
  audio_url TEXT,
  category TEXT,
  cost_price NUMERIC(10,2) NOT NULL DEFAULT 0,
  selling_price NUMERIC(10,2) NOT NULL DEFAULT 0,
  compare_at_price NUMERIC(10,2) DEFAULT NULL,
  badge VARCHAR(50) DEFAULT NULL,
  profit_per_unit NUMERIC(10,2) GENERATED ALWAYS AS (selling_price - cost_price) STORED,
  profit_margin NUMERIC(5,2) GENERATED ALWAYS AS (
    CASE
      WHEN selling_price > 0::numeric THEN ((selling_price - cost_price) / selling_price) * 100::numeric
      ELSE 0::numeric
    END
  ) STORED,
  stock_status TEXT DEFAULT 'in_stock',
  stock_quantity INTEGER DEFAULT 0,
  low_stock_threshold INTEGER DEFAULT 10,
  total_sold INTEGER DEFAULT 0,
  sku VARCHAR(100),
  has_variants BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- 2.10 Product Options (e.g. Size, Color)
CREATE TABLE IF NOT EXISTS public.product_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  position INT DEFAULT 0,
  values TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2.11 Product Variants (Purchasable SKUs)
CREATE TABLE IF NOT EXISTS public.product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  sku VARCHAR(100),
  barcode VARCHAR(100),
  cost_price DECIMAL(10,2) DEFAULT 0,
  selling_price DECIMAL(10,2) NOT NULL,
  compare_at_price DECIMAL(10,2),
  stock_quantity INT NOT NULL DEFAULT 0,
  image_url TEXT,
  option_values JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN DEFAULT true,
  position INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2.12 Product Reviews
CREATE TABLE IF NOT EXISTS public.product_reviews (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  avatar_url TEXT,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2.13 Orders
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  order_number INTEGER NOT NULL DEFAULT nextval('public.orders_order_number_seq'::regclass),
  source VARCHAR(20) DEFAULT 'storefront' CHECK (source IN ('storefront', 'manual', 'smart_paste', 'whatsapp_ai')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),

  -- Pricing & Profit
  subtotal NUMERIC(10,2) NOT NULL DEFAULT 0,
  delivery_charge NUMERIC(10,2) DEFAULT 0,
  shipping_cost NUMERIC(10,2) DEFAULT 0,
  tax NUMERIC(10,2) DEFAULT 0,
  discount NUMERIC(10,2) DEFAULT 0,
  total_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  total_cost NUMERIC(10,2) NOT NULL DEFAULT 0,
  total_profit NUMERIC(10,2) GENERATED ALWAYS AS (total_amount - total_cost) STORED,
  profit NUMERIC(10,2) GENERATED ALWAYS AS (total_amount - total_cost) STORED,

  -- Payment
  payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('pending', 'unpaid', 'paid', 'cod', 'refunded')),
  payment_method TEXT,
  payment_method_v2 VARCHAR(20) DEFAULT 'cod' CHECK (payment_method_v2 IN ('cod', 'upi', 'online')),
  payment_status_v2 VARCHAR(20) DEFAULT 'pending' CHECK (payment_status_v2 IN ('pending', 'confirmed', 'failed', 'refunded')),

  -- Customer & Shipping Snapshot
  customer_name VARCHAR(255),
  customer_phone VARCHAR(20),
  customer_email VARCHAR(255),
  shipping_name VARCHAR(255),
  shipping_phone VARCHAR(20),
  shipping_line1 TEXT,
  shipping_line2 TEXT,
  shipping_city VARCHAR(100),
  shipping_state VARCHAR(100),
  shipping_pincode VARCHAR(10),
  shipping_address JSONB,

  -- Courier & Fulfillment (Shiprocket / India Post)
  courier_service VARCHAR(100),
  courier_partner VARCHAR(100),
  tracking_number VARCHAR(100),
  shipment_id VARCHAR(100),
  shipping_label_url TEXT,

  -- Notes & Timestamps
  notes TEXT,
  order_notes TEXT,
  internal_notes TEXT,
  whatsapp_sent BOOLEAN DEFAULT false,
  last_update_email_sent_at TIMESTAMPTZ,
  confirmed_at TIMESTAMPTZ,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

ALTER SEQUENCE public.orders_order_number_seq OWNED BY public.orders.order_number;

-- 2.14 Order Items
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  variant_id UUID REFERENCES public.product_variants(id) ON DELETE SET NULL,
  variant_options JSONB DEFAULT '{}'::jsonb,
  product_name TEXT NOT NULL,
  product_image TEXT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_cost_price NUMERIC(10,2) NOT NULL DEFAULT 0,
  unit_selling_price NUMERIC(10,2) NOT NULL DEFAULT 0,
  unit_price NUMERIC(10,2) DEFAULT 0,
  subtotal NUMERIC(10,2) GENERATED ALWAYS AS (quantity::numeric * unit_selling_price) STORED,
  profit NUMERIC(10,2) GENERATED ALWAYS AS ((unit_selling_price - unit_cost_price) * quantity::numeric) STORED,
  total_price NUMERIC(10,2) GENERATED ALWAYS AS (quantity::numeric * unit_price) STORED,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- 2.15 Order Status History
CREATE TABLE IF NOT EXISTS public.order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  notes TEXT,
  courier_service TEXT,
  tracking_number TEXT,
  changed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2.16 Enquiries (CRM Lead Capture + Follow-Up Tracking)
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_name TEXT,
  phone TEXT,
  message TEXT NOT NULL,
  source TEXT DEFAULT 'whatsapp' CHECK (source IN ('whatsapp', 'instagram', 'manual', 'storefront', 'whatsapp_ai')),
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'needs_follow_up', 'converted', 'dropped')),
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  converted_order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  followup_date DATE,
  follow_up_date TIMESTAMPTZ,
  follow_up_notes TEXT,
  follow_up_count INTEGER DEFAULT 0,
  followup_notified BOOLEAN DEFAULT false,
  last_contacted_at TIMESTAMPTZ,
  last_reminder_sent_at TIMESTAMPTZ,
  is_deleted BOOLEAN DEFAULT false,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- 2.17 Enquiry Follow-Ups (CRM Activity Timeline)
CREATE TABLE IF NOT EXISTS public.enquiry_follow_ups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES public.enquiries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  action TEXT NOT NULL CHECK (action IN ('whatsapp_sent', 'called', 'note_added', 'status_changed', 'follow_up_scheduled')),
  note TEXT,
  whatsapp_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.18 Todos (Daily Assistant)
CREATE TABLE IF NOT EXISTS public.todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT false,
  is_auto_generated BOOLEAN NOT NULL DEFAULT false,
  source_type TEXT,
  source_id UUID,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2.19 Notifications
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('high', 'normal', 'low')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  entity_type TEXT CHECK (entity_type IN ('enquiry', 'product', 'wallet', 'subscription', 'system', 'referral', 'order')),
  entity_id UUID,
  data JSONB DEFAULT '{}'::jsonb,
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.20 Referrals
CREATE TABLE IF NOT EXISTS public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  referee_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'converted')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.21 Wallet Transactions
CREATE TABLE IF NOT EXISTS public.wallet_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount NUMERIC NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('referral_reward', 'signup_reward', 'subscription_debit')),
  description TEXT NOT NULL,
  referral_id UUID REFERENCES public.referrals(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.22 WhatsApp Template Customizations
CREATE TABLE IF NOT EXISTS public.whatsapp_template_customizations (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  template_type TEXT NOT NULL CHECK (template_type IN ('order_confirmation', 'payment_reminder', 'shipped_update', 'delivered_confirmation', 'follow_up')),
  custom_message TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (user_id, template_type)
);

-- 2.23 Store Analytics
CREATE TABLE IF NOT EXISTS public.store_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  session_id VARCHAR(100) NOT NULL,
  event_type VARCHAR(50) NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  referrer TEXT,
  device_type VARCHAR(20),
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2.24 Cart Sessions
CREATE TABLE IF NOT EXISTS public.cart_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_slug VARCHAR(100) NOT NULL,
  session_id VARCHAR(100) NOT NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2.25 CMS Sections (Modular Storefront Builder)
CREATE TABLE IF NOT EXISTS public.cms_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  section_type TEXT NOT NULL,
  label TEXT,
  is_enabled BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  CONSTRAINT uni_cms_sections_user_type UNIQUE (user_id, section_type)
);

-- 2.26 Hero Banners (Headless & Storefront Banners)
CREATE TABLE IF NOT EXISTS public.hero_banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT,
  subtitle TEXT,
  image_url TEXT NOT NULL,
  button_text TEXT,
  button_url TEXT,
  click_action TEXT,
  click_target TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2.27 Shipping Rates (Custom Store Delivery Rules)
CREATE TABLE IF NOT EXISTS public.shipping_rates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  rate NUMERIC(10,2) NOT NULL DEFAULT 0,
  min_order_amount NUMERIC(10,2),
  pin_codes TEXT[],
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2.28 Seller Shipping Configs (Shiprocket & India Post Courier Automation)
CREATE TABLE IF NOT EXISTS public.seller_shipping_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  provider VARCHAR(50) NOT NULL DEFAULT 'shiprocket',
  email TEXT NOT NULL,
  password_encrypted TEXT,
  token TEXT,
  token_expires_at TIMESTAMPTZ,
  pickup_location TEXT,
  available_pickup_locations JSONB DEFAULT '[]'::jsonb,
  is_connected BOOLEAN DEFAULT false,
  is_test_mode BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT uq_seller_shipping_provider UNIQUE (user_id, provider)
);

-- 2.29 Custom Website Requests
CREATE TABLE IF NOT EXISTS public.custom_website_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending',
  contact_phone TEXT,
  contact_email TEXT,
  business_name TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- 2.30 Landing Popup Leads
CREATE TABLE IF NOT EXISTS public.landing_popup_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new'
);

-- 2.31 Auth OTPs
CREATE TABLE IF NOT EXISTS public.auth_otps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  otp_code TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2.32 Auth OTP Attempts (Rate Limiting)
CREATE TABLE IF NOT EXISTS public.auth_otp_attempts (
  email TEXT PRIMARY KEY,
  attempt_count INT DEFAULT 0,
  failed_verifications INT DEFAULT 0,
  last_attempt_at TIMESTAMPTZ DEFAULT now(),
  blocked_until TIMESTAMPTZ
);

-- 2.33 Email Logs
CREATE TABLE IF NOT EXISTS public.email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient TEXT NOT NULL,
  template_id TEXT NOT NULL,
  status TEXT NOT NULL,
  error TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2.34 Login Attempts
CREATE TABLE IF NOT EXISTS public.login_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT,
  ip_address TEXT,
  created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT now()
);

-- 2.35 Signup IP Log
CREATE TABLE IF NOT EXISTS public.signup_ip_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_address TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2.36 User Sessions (Device Security Tracking)
CREATE TABLE IF NOT EXISTS public.user_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  session_token TEXT UNIQUE NOT NULL,
  device_info JSONB DEFAULT '{}'::jsonb,
  ip_address TEXT,
  location TEXT,
  user_agent TEXT,
  browser TEXT,
  os TEXT,
  device_type TEXT DEFAULT 'desktop',
  is_current BOOLEAN DEFAULT false,
  login_success BOOLEAN DEFAULT true,
  last_active TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now(),
  expires_at TIMESTAMPTZ DEFAULT (now() + interval '30 days')
);

-- 2.37 Security Preferences
CREATE TABLE IF NOT EXISTS public.security_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email_on_new_login BOOLEAN DEFAULT true,
  email_on_password_change BOOLEAN DEFAULT true,
  email_on_suspicious_activity BOOLEAN DEFAULT true,
  weekly_security_summary BOOLEAN DEFAULT false,
  two_factor_enabled BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================================
-- SECTION 3: PERFORMANCE & UNIQUENESS INDEXES
-- ============================================================================
CREATE UNIQUE INDEX IF NOT EXISTS profiles_phone_unique
  ON public.profiles (phone) WHERE phone IS NOT NULL AND phone <> '';
CREATE UNIQUE INDEX IF NOT EXISTS profiles_store_slug_unique
  ON public.profiles (store_slug) WHERE store_slug IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_profiles_shop_slug ON public.profiles (shop_slug);
CREATE INDEX IF NOT EXISTS idx_profiles_custom_domain ON public.profiles (custom_domain);
CREATE INDEX IF NOT EXISTS idx_profiles_created_at ON public.profiles (created_at);
CREATE INDEX IF NOT EXISTS idx_profiles_api_key_hash
  ON public.profiles (api_key_hash) WHERE api_key_hash IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_customers_user_id ON public.customers (user_id);
CREATE INDEX IF NOT EXISTS idx_products_user_id ON public.products (user_id);
CREATE INDEX IF NOT EXISTS idx_product_options_product_id ON public.product_options (product_id);
CREATE INDEX IF NOT EXISTS idx_product_variants_product_id ON public.product_variants (product_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_product_id ON public.product_reviews (product_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_created_at ON public.product_reviews (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders (user_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON public.orders (customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders (status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items (order_id);
CREATE INDEX IF NOT EXISTS idx_order_status_history_order_id ON public.order_status_history (order_id);
CREATE INDEX IF NOT EXISTS idx_order_status_history_created_at ON public.order_status_history (created_at DESC);

CREATE INDEX IF NOT EXISTS enquiries_user_id_idx ON public.enquiries (user_id);
CREATE INDEX IF NOT EXISTS enquiries_status_idx ON public.enquiries (status);
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON public.enquiries (created_at);
CREATE INDEX IF NOT EXISTS idx_enquiries_followup_date_notified
  ON public.enquiries (followup_date, followup_notified) WHERE followup_notified = false;
CREATE INDEX IF NOT EXISTS idx_enquiry_follow_ups_enquiry_id ON public.enquiry_follow_ups (enquiry_id);

CREATE INDEX IF NOT EXISTS todos_user_id_idx ON public.todos (user_id);
CREATE INDEX IF NOT EXISTS todos_completed_idx ON public.todos (completed);
CREATE INDEX IF NOT EXISTS todos_created_at_idx ON public.todos (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id_is_read ON public.notifications (user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON public.notifications (type);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON public.notifications (created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_notifications_entity_id_type
  ON public.notifications (entity_id, type) WHERE entity_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_referrals_referrer ON public.referrals (referrer_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referee ON public.referrals (referee_id);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON public.referrals (status);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_user ON public.wallet_transactions (user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_created ON public.wallet_transactions (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_usage_tracking_user_period ON public.usage_tracking (user_id, period_start, period_end);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_user_id ON public.user_subscriptions (user_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_status ON public.user_subscriptions (status);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_expiry_check ON public.user_subscriptions (current_period_end, expiry_notified_at);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_user_id ON public.payment_transactions (user_id);

CREATE INDEX IF NOT EXISTS idx_template_customizations_user ON public.whatsapp_template_customizations (user_id);
CREATE INDEX IF NOT EXISTS idx_template_customizations_active ON public.whatsapp_template_customizations (user_id, is_active);
CREATE INDEX IF NOT EXISTS idx_cms_sections_user_id ON public.cms_sections (user_id);
CREATE INDEX IF NOT EXISTS idx_cms_sections_user_sort ON public.cms_sections (user_id, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_custom_website_requests_user_id ON public.custom_website_requests (user_id);
CREATE INDEX IF NOT EXISTS idx_custom_website_requests_status ON public.custom_website_requests (status);
CREATE INDEX IF NOT EXISTS idx_hero_banners_store_id ON public.hero_banners (store_id);
CREATE INDEX IF NOT EXISTS idx_shipping_rates_store_id ON public.shipping_rates (store_id);
CREATE INDEX IF NOT EXISTS idx_auth_otps_email ON public.auth_otps (email);
CREATE INDEX IF NOT EXISTS login_attempts_idx ON public.login_attempts (email, ip_address, created_at);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON public.user_sessions (user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_last_active ON public.user_sessions (last_active DESC);
CREATE INDEX IF NOT EXISTS idx_user_sessions_created_at ON public.user_sessions (created_at DESC);

-- ============================================================================
-- SECTION 4: ALL DATABASE FUNCTIONS & RPCs (DEDUPLICATED & BUG-FIXED)
-- ============================================================================

-- 4.1 Timestamp Helpers
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_todos_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_whatsapp_template_timestamp()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 4.2 Referral Code Generator
CREATE OR REPLACE FUNCTION public.generate_referral_code()
RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE
  v_code TEXT;
  v_exists BOOLEAN;
BEGIN
  LOOP
    v_code := UPPER(SUBSTRING(MD5(RANDOM()::TEXT || CLOCK_TIMESTAMP()::TEXT) FROM 1 FOR 8));
    SELECT EXISTS(SELECT 1 FROM public.profiles WHERE referral_code = v_code) INTO v_exists;
    EXIT WHEN NOT v_exists;
  END LOOP;
  RETURN v_code;
END;
$$;

CREATE OR REPLACE FUNCTION public.set_referral_code()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.referral_code IS NULL THEN
    NEW.referral_code := public.generate_referral_code();
  END IF;
  RETURN NEW;
END;
$$;

-- 4.3 Notifications Helper RPC
CREATE OR REPLACE FUNCTION public.create_notification(
  p_user_id UUID,
  p_type TEXT,
  p_priority TEXT,
  p_title TEXT,
  p_message TEXT,
  p_entity_type TEXT DEFAULT NULL,
  p_entity_id UUID DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_notification_id UUID;
BEGIN
  INSERT INTO public.notifications (
    user_id, type, priority, title, message, entity_type, entity_id
  )
  VALUES (
    p_user_id, p_type, p_priority, p_title, p_message, p_entity_type, p_entity_id
  )
  ON CONFLICT (entity_id, type) WHERE entity_id IS NOT NULL DO NOTHING
  RETURNING id INTO v_notification_id;

  RETURN v_notification_id;
END;
$$;

-- 4.4 Wallet Transaction RPC (Single Clean 5-Param Signature with Optional referral_id)
DROP FUNCTION IF EXISTS public.add_wallet_transaction(UUID, NUMERIC, TEXT, TEXT);
CREATE OR REPLACE FUNCTION public.add_wallet_transaction(
  p_user_id UUID,
  p_amount NUMERIC,
  p_type TEXT,
  p_description TEXT,
  p_referral_id UUID DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.wallet_transactions (user_id, amount, type, description, referral_id)
  VALUES (p_user_id, p_amount, p_type, p_description, p_referral_id);

  UPDATE public.profiles
  SET wallet_balance = wallet_balance + p_amount
  WHERE id = p_user_id;
END;
$$;

-- 4.5 Notify Referral Reward Trigger Function
CREATE OR REPLACE FUNCTION public.notify_referral_reward()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  IF NEW.type = 'referral_reward' THEN
    PERFORM public.create_notification(
      NEW.user_id,
      'referral_reward',
      'high',
      'Referral reward credited',
      NEW.description || ' - ₹' || NEW.amount || ' added to your Slateduo wallet',
      'wallet',
      NEW.id
    );
  END IF;
  RETURN NEW;
END;
$$;

-- 4.6 Referral Entry & Signup Referral Processing
CREATE OR REPLACE FUNCTION public.create_referral_entry(
  p_referee_id UUID,
  p_referral_code TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_referrer_id UUID;
  v_referral_id UUID;
BEGIN
  SELECT id INTO v_referrer_id
  FROM public.profiles
  WHERE referral_code = p_referral_code;

  IF v_referrer_id IS NOT NULL AND v_referrer_id != p_referee_id THEN
    INSERT INTO public.referrals (referrer_id, referee_id, status)
    VALUES (v_referrer_id, p_referee_id, 'pending')
    ON CONFLICT (referee_id) DO NOTHING
    RETURNING id INTO v_referral_id;

    IF v_referral_id IS NOT NULL THEN
      PERFORM public.add_wallet_transaction(
        p_referee_id,
        50,
        'signup_reward',
        'Slateduo referral signup reward',
        v_referral_id
      );
    END IF;
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.process_signup_referral(p_user_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_referral_code TEXT;
  v_referrer_id UUID;
  v_referral_id UUID;
  v_already_processed BOOLEAN;
BEGIN
  SELECT referral_processed_at IS NOT NULL, business_address
  INTO v_already_processed, v_referral_code
  FROM public.profiles
  WHERE id = p_user_id;

  IF v_already_processed THEN
    RETURN jsonb_build_object('success', true, 'message', 'Already processed', 'credited', false);
  END IF;

  IF v_referral_code IS NULL OR v_referral_code = '' THEN
    UPDATE public.profiles SET referral_processed_at = NOW() WHERE id = p_user_id;
    RETURN jsonb_build_object('success', true, 'message', 'No referral code', 'credited', false);
  END IF;

  SELECT id INTO v_referrer_id
  FROM public.profiles
  WHERE referral_code = v_referral_code AND id != p_user_id;

  IF v_referrer_id IS NULL THEN
    UPDATE public.profiles
    SET referral_processed_at = NOW(), business_address = NULL
    WHERE id = p_user_id;
    RETURN jsonb_build_object('success', false, 'message', 'Invalid referral code', 'credited', false);
  END IF;

  INSERT INTO public.referrals (referrer_id, referee_id, status)
  VALUES (v_referrer_id, p_user_id, 'pending')
  ON CONFLICT (referee_id) DO UPDATE SET status = 'pending'
  RETURNING id INTO v_referral_id;

  PERFORM public.add_wallet_transaction(
    p_user_id,
    50,
    'signup_reward',
    'Slateduo referral signup bonus',
    v_referral_id
  );

  UPDATE public.profiles
  SET referral_processed_at = NOW(), business_address = NULL
  WHERE id = p_user_id;

  RETURN jsonb_build_object(
    'success', true,
    'message', 'Referral credit applied',
    'credited', true,
    'amount', 50,
    'referrer_id', v_referrer_id
  );
EXCEPTION
  WHEN OTHERS THEN
    RETURN jsonb_build_object('success', false, 'message', 'Processing error: ' || SQLERRM, 'credited', false);
END;
$$;

CREATE OR REPLACE FUNCTION public.process_pending_referrals()
RETURNS TABLE (user_id UUID, result JSONB)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  RETURN QUERY
  SELECT p.id, public.process_signup_referral(p.id)
  FROM public.profiles p
  WHERE p.referral_processed_at IS NULL
    AND p.created_at > NOW() - INTERVAL '7 days'
    AND p.business_address IS NOT NULL
  LIMIT 100;
END;
$$;

-- 4.7 Referral Conversion Rewards (Race-Condition Protected with Advisory Lock)
DROP FUNCTION IF EXISTS public.process_referral_rewards(UUID);
CREATE OR REPLACE FUNCTION public.process_referral_rewards(p_referee_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_lock_key BIGINT;
  v_referrer_id UUID;
  v_referral_id UUID;
  v_referee_name TEXT;
  v_already_rewarded BOOLEAN;
BEGIN
  v_lock_key := ('x' || substring(md5(p_referee_id::text), 1, 15))::bit(60)::bigint;

  IF NOT pg_try_advisory_xact_lock(v_lock_key) THEN
    RAISE NOTICE 'Referral reward already processing for user %', p_referee_id;
    RETURN;
  END IF;

  SELECT is_referral_rewarded INTO v_already_rewarded
  FROM public.profiles
  WHERE id = p_referee_id;

  IF v_already_rewarded THEN
    RETURN;
  END IF;

  SELECT r.id, r.referrer_id, COALESCE(p.business_name, p.full_name, 'User')
  INTO v_referral_id, v_referrer_id, v_referee_name
  FROM public.referrals r
  JOIN public.profiles p ON p.id = r.referee_id
  WHERE r.referee_id = p_referee_id AND r.status = 'pending';

  IF v_referrer_id IS NULL THEN
    RETURN;
  END IF;

  UPDATE public.referrals SET status = 'converted' WHERE id = v_referral_id;

  PERFORM public.add_wallet_transaction(
    v_referrer_id,
    75,
    'referral_reward',
    'Referral conversion reward by ' || v_referee_name,
    v_referral_id
  );

  UPDATE public.profiles
  SET is_referral_rewarded = true, referral_processed_at = NOW()
  WHERE id = p_referee_id;
EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'Referral reward error: %', SQLERRM;
END;
$$;

-- 4.8 Auth Signup Triggers (Profile, Default Subscription, Security Preferences)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (
    id, full_name, business_name, phone, email, referral_code
  )
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'business_name', ''),
    NULLIF(TRIM(COALESCE(NEW.raw_user_meta_data->>'phone', '')), ''),
    NEW.email,
    NULL
  )
  ON CONFLICT (id) DO NOTHING;

  IF NEW.raw_user_meta_data->>'referral_code' IS NOT NULL THEN
    UPDATE public.profiles
    SET business_address = NEW.raw_user_meta_data->>'referral_code'
    WHERE id = NEW.id;
  END IF;

  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'Profile creation warning: %', SQLERRM;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.create_default_subscription()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_free_plan_id UUID;
BEGIN
  SELECT id INTO v_free_plan_id
  FROM public.subscription_plans
  WHERE name = 'free'
  LIMIT 1;

  IF v_free_plan_id IS NULL THEN
    RAISE EXCEPTION 'Free plan not found in subscription_plans table';
  END IF;

  INSERT INTO public.user_subscriptions (
    user_id, plan_id, status, current_period_start, current_period_end
  )
  VALUES (
    NEW.id, v_free_plan_id, 'active', NOW(), NOW() + INTERVAL '10 years'
  )
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.create_security_preferences()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.security_preferences (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- 4.9 Order, Usage, Stock & Customer Stats Functions
CREATE OR REPLACE FUNCTION public.check_order_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_plan_limit INTEGER;
  v_current_usage INTEGER;
  v_period_start DATE;
BEGIN
  SELECT sp.order_limit INTO v_plan_limit
  FROM public.user_subscriptions us
  JOIN public.subscription_plans sp ON us.plan_id = sp.id
  WHERE us.user_id = NEW.user_id AND us.status = 'active';

  IF v_plan_limit IS NULL THEN
    RETURN NEW;
  END IF;

  v_period_start := DATE_TRUNC('month', NOW())::DATE;

  SELECT COALESCE(count, 0) INTO v_current_usage
  FROM public.usage_tracking
  WHERE user_id = NEW.user_id
    AND resource_type = 'orders'
    AND period_start = v_period_start;

  IF v_current_usage >= v_plan_limit THEN
    RAISE EXCEPTION 'Order limit reached. Please upgrade your Slateduo plan.';
  END IF;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.track_order_usage()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_period_start DATE;
  v_period_end DATE;
BEGIN
  v_period_start := DATE_TRUNC('month', NOW())::DATE;
  v_period_end := (DATE_TRUNC('month', NOW()) + INTERVAL '1 month' - INTERVAL '1 day')::DATE;

  INSERT INTO public.usage_tracking (user_id, resource_type, period_start, period_end, count)
  VALUES (NEW.user_id, 'orders', v_period_start, v_period_end, 1)
  ON CONFLICT (user_id, resource_type, period_start)
  DO UPDATE SET count = public.usage_tracking.count + 1;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.create_initial_order_status_history()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO public.order_status_history (order_id, status, changed_by, created_at)
  VALUES (NEW.id, NEW.status, NEW.user_id, COALESCE(NEW.created_at, NOW()));
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.generate_order_number()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.order_number IS NULL THEN
    NEW.order_number := nextval('public.orders_order_number_seq');
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.deduct_product_stock(
  p_product_id UUID,
  p_quantity INTEGER
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_new_quantity INTEGER;
BEGIN
  UPDATE public.products
  SET
    stock_quantity = GREATEST(stock_quantity - p_quantity, 0),
    stock_status = CASE
      WHEN stock_quantity - p_quantity <= 0 THEN 'out_of_stock'
      WHEN stock_quantity - p_quantity <= COALESCE(low_stock_threshold, 5) THEN 'low_stock'
      ELSE 'in_stock'
    END,
    updated_at = NOW()
  WHERE id = p_product_id
  RETURNING stock_quantity INTO v_new_quantity;

  RETURN v_new_quantity;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_stock_status()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    IF NEW.stock_quantity IS NULL OR NEW.stock_quantity <= 0 THEN
      NEW.stock_status := 'out_of_stock';
    ELSIF NEW.stock_quantity <= COALESCE(NEW.low_stock_threshold, 10) THEN
      NEW.stock_status := 'low_stock';
    ELSE
      NEW.stock_status := COALESCE(NEW.stock_status, 'in_stock');
    END IF;
  ELSIF (TG_OP = 'UPDATE' AND OLD.stock_quantity IS DISTINCT FROM NEW.stock_quantity) THEN
    IF NEW.stock_quantity <= 0 THEN
      NEW.stock_status := 'out_of_stock';
    ELSIF NEW.stock_quantity <= COALESCE(NEW.low_stock_threshold, 10) THEN
      NEW.stock_status := 'low_stock';
    ELSE
      NEW.stock_status := 'in_stock';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_customer_stats()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    IF NEW.customer_id IS NOT NULL THEN
      UPDATE public.customers
      SET
        total_orders = total_orders + 1,
        total_spent = total_spent + NEW.total_amount,
        last_order_date = NEW.created_at
      WHERE id = NEW.customer_id;
    END IF;
    RETURN NEW;

  ELSIF (TG_OP = 'UPDATE') THEN
    IF (OLD.customer_id IS DISTINCT FROM NEW.customer_id) THEN
      IF OLD.customer_id IS NOT NULL THEN
        UPDATE public.customers
        SET
          total_orders = GREATEST(total_orders - 1, 0),
          total_spent = GREATEST(total_spent - OLD.total_amount, 0),
          last_order_date = (SELECT MAX(created_at) FROM public.orders WHERE customer_id = OLD.customer_id AND id != OLD.id)
        WHERE id = OLD.customer_id;
      END IF;
      IF NEW.customer_id IS NOT NULL THEN
        UPDATE public.customers
        SET
          total_orders = total_orders + 1,
          total_spent = total_spent + NEW.total_amount,
          last_order_date = NEW.created_at
        WHERE id = NEW.customer_id;
      END IF;
    ELSIF (OLD.total_amount IS DISTINCT FROM NEW.total_amount AND NEW.customer_id IS NOT NULL) THEN
      UPDATE public.customers
      SET total_spent = total_spent - OLD.total_amount + NEW.total_amount
      WHERE id = NEW.customer_id;
    END IF;
    RETURN NEW;

  ELSIF (TG_OP = 'DELETE') THEN
    IF OLD.customer_id IS NOT NULL THEN
      UPDATE public.customers
      SET
        total_orders = GREATEST(total_orders - 1, 0),
        total_spent = GREATEST(total_spent - OLD.total_amount, 0),
        last_order_date = (SELECT MAX(created_at) FROM public.orders WHERE customer_id = OLD.customer_id AND id != OLD.id)
      WHERE id = OLD.customer_id;
    END IF;
    RETURN OLD;
  END IF;

  RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION public.recalculate_customer_stats(customer_uuid UUID)
RETURNS VOID LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.customers
  SET
    total_orders = (SELECT COUNT(*) FROM public.orders WHERE customer_id = customer_uuid),
    total_spent = (SELECT COALESCE(SUM(total_amount), 0) FROM public.orders WHERE customer_id = customer_uuid),
    last_order_date = (SELECT MAX(created_at) FROM public.orders WHERE customer_id = customer_uuid)
  WHERE id = customer_uuid;
END;
$$;

CREATE OR REPLACE FUNCTION public.recalculate_all_customer_stats()
RETURNS VOID LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.customers c
  SET
    total_orders = (SELECT COUNT(*) FROM public.orders o WHERE o.customer_id = c.id),
    total_spent = (SELECT COALESCE(SUM(total_amount), 0) FROM public.orders o WHERE o.customer_id = c.id),
    last_order_date = (SELECT MAX(created_at) FROM public.orders o WHERE o.customer_id = c.id);
END;
$$;

-- ============================================================================
-- SECTION 5: ALL TRIGGERS (IDEMPOTENT DROP + CREATE)
-- ============================================================================

-- Auth User Triggers
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

DROP TRIGGER IF EXISTS on_auth_user_created_security ON auth.users;
CREATE TRIGGER on_auth_user_created_security
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.create_security_preferences();

-- Profile Triggers
DROP TRIGGER IF EXISTS trigger_set_referral_code ON public.profiles;
CREATE TRIGGER trigger_set_referral_code
  BEFORE INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_referral_code();

DROP TRIGGER IF EXISTS on_profile_created ON public.profiles;
CREATE TRIGGER on_profile_created
  AFTER INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.create_default_subscription();

DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Customer & Product Triggers
DROP TRIGGER IF EXISTS handle_customers_update ON public.customers;
CREATE TRIGGER handle_customers_update
  BEFORE UPDATE ON public.customers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS auto_update_stock_status ON public.products;
CREATE TRIGGER auto_update_stock_status
  BEFORE INSERT OR UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_stock_status();

DROP TRIGGER IF EXISTS handle_products_update ON public.products;
CREATE TRIGGER handle_products_update
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS handle_product_reviews_update ON public.product_reviews;
CREATE TRIGGER handle_product_reviews_update
  BEFORE UPDATE ON public.product_reviews
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Order Triggers
DROP TRIGGER IF EXISTS enforce_order_limit ON public.orders;
CREATE TRIGGER enforce_order_limit
  BEFORE INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.check_order_limit();

DROP TRIGGER IF EXISTS set_order_number ON public.orders;
CREATE TRIGGER set_order_number
  BEFORE INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.generate_order_number();

DROP TRIGGER IF EXISTS on_order_created_create_status_history ON public.orders;
CREATE TRIGGER on_order_created_create_status_history
  AFTER INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.create_initial_order_status_history();

DROP TRIGGER IF EXISTS on_order_created_track_usage ON public.orders;
CREATE TRIGGER on_order_created_track_usage
  AFTER INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.track_order_usage();

DROP TRIGGER IF EXISTS update_customer_stats_on_order_change ON public.orders;
CREATE TRIGGER update_customer_stats_on_order_change
  AFTER INSERT OR UPDATE OR DELETE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_customer_stats();

DROP TRIGGER IF EXISTS handle_orders_update ON public.orders;
CREATE TRIGGER handle_orders_update
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Todos, Templates & Wallet Triggers
DROP TRIGGER IF EXISTS update_todos_updated_at_trigger ON public.todos;
CREATE TRIGGER update_todos_updated_at_trigger
  BEFORE UPDATE ON public.todos
  FOR EACH ROW EXECUTE FUNCTION public.update_todos_updated_at();

DROP TRIGGER IF EXISTS update_whatsapp_template_timestamp ON public.whatsapp_template_customizations;
CREATE TRIGGER update_whatsapp_template_timestamp
  BEFORE UPDATE ON public.whatsapp_template_customizations
  FOR EACH ROW EXECUTE FUNCTION public.update_whatsapp_template_timestamp();

DROP TRIGGER IF EXISTS trigger_notify_referral_reward ON public.wallet_transactions;
CREATE TRIGGER trigger_notify_referral_reward
  AFTER INSERT ON public.wallet_transactions
  FOR EACH ROW EXECUTE FUNCTION public.notify_referral_reward();

-- ============================================================================
-- SECTION 6: ROW LEVEL SECURITY (RLS) + COLUMN-LEVEL SECURITY HARDENING
-- ============================================================================

-- Enable RLS across all tables
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiry_follow_ups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.todos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whatsapp_template_customizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipping_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_shipping_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_website_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.landing_popup_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.auth_otps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.auth_otp_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.login_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.signup_ip_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_preferences ENABLE ROW LEVEL SECURITY;

-- 6.0 Base Role Table, Sequence & Function Grants (Required on Supabase Postgres 15/17)
-- RLS policies still enforce row-level isolation for `authenticated` and `anon`.
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated;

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

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON TABLES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT USAGE, SELECT ON SEQUENCES TO anon, authenticated, service_role;

-- 6.1 Hardened Column-Level Grants for Anonymous Public Storefront
-- Protects PAN, GSTIN, Wallet Balance, API Keys & Wholesale Cost Price from anon inspection!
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

-- 6.2 Profiles Policies
DROP POLICY IF EXISTS "Allow public read access to profiles" ON public.profiles;
CREATE POLICY "Allow public read access to profiles" ON public.profiles FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Users can insert own profile during signup" ON public.profiles;
CREATE POLICY "Users can insert own profile during signup" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- 6.3 Subscription Plans, Subscriptions, Usage, Payments, Invoices
DROP POLICY IF EXISTS "Anyone can view active plans" ON public.subscription_plans;
CREATE POLICY "Anyone can view active plans" ON public.subscription_plans FOR SELECT TO public USING (is_active = true);

DROP POLICY IF EXISTS "Users can view own subscription" ON public.user_subscriptions;
CREATE POLICY "Users can view own subscription" ON public.user_subscriptions FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own subscription during signup" ON public.user_subscriptions;
CREATE POLICY "Users can insert own subscription during signup" ON public.user_subscriptions FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own usage" ON public.usage_tracking;
CREATE POLICY "Users can view own usage" ON public.usage_tracking FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own transactions" ON public.payment_transactions;
CREATE POLICY "Users can view own transactions" ON public.payment_transactions FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own transactions" ON public.payment_transactions;
CREATE POLICY "Users can insert own transactions" ON public.payment_transactions FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own transactions" ON public.payment_transactions;
CREATE POLICY "Users can update own transactions" ON public.payment_transactions FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own invoices" ON public.invoices;
CREATE POLICY "Users can view their own invoices" ON public.invoices FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- 6.4 Customers & Categories
DROP POLICY IF EXISTS "Users can manage their own customers" ON public.customers;
CREATE POLICY "Users can manage their own customers" ON public.customers FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public can view categories" ON public.categories;
CREATE POLICY "Public can view categories" ON public.categories FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Users can manage their own categories" ON public.categories;
CREATE POLICY "Users can manage their own categories" ON public.categories FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 6.5 Products, Options, Variants & Reviews
DROP POLICY IF EXISTS "Allow public read access to products" ON public.products;
CREATE POLICY "Allow public read access to products" ON public.products FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Users can manage their own products" ON public.products;
CREATE POLICY "Users can manage their own products" ON public.products FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public read product options" ON public.product_options;
CREATE POLICY "Public read product options" ON public.product_options FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Owners manage product options" ON public.product_options;
CREATE POLICY "Owners manage product options" ON public.product_options FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.products WHERE products.id = product_options.product_id AND products.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public read product variants" ON public.product_variants;
CREATE POLICY "Public read product variants" ON public.product_variants FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Owners manage product variants" ON public.product_variants;
CREATE POLICY "Owners manage product variants" ON public.product_variants FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.products WHERE products.id = product_variants.product_id AND products.user_id = auth.uid()));

DROP POLICY IF EXISTS "Public can view product reviews" ON public.product_reviews;
CREATE POLICY "Public can view product reviews" ON public.product_reviews FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Public can insert product reviews" ON public.product_reviews;
CREATE POLICY "Public can insert product reviews" ON public.product_reviews FOR INSERT TO public
  WITH CHECK (rating >= 1 AND rating <= 5 AND length(trim(customer_name)) > 1 AND length(trim(comment)) > 1);

-- 6.6 Orders, Order Items & Status History (Public storefront inserts go via service_role Server Action)
DROP POLICY IF EXISTS "Users can manage their own orders" ON public.orders;
CREATE POLICY "Users can manage their own orders" ON public.orders FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage items in their own orders" ON public.order_items;
CREATE POLICY "Users can manage items in their own orders" ON public.order_items FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()));

DROP POLICY IF EXISTS "Users can view their order status history" ON public.order_status_history;
CREATE POLICY "Users can view their order status history" ON public.order_status_history FOR SELECT TO authenticated USING (changed_by = auth.uid());

DROP POLICY IF EXISTS "Users can create status history" ON public.order_status_history;
CREATE POLICY "Users can create status history" ON public.order_status_history FOR INSERT TO authenticated WITH CHECK (changed_by = auth.uid());

-- 6.7 Enquiries & Follow-Ups
DROP POLICY IF EXISTS "Users can manage own enquiries" ON public.enquiries;
CREATE POLICY "Users can manage own enquiries" ON public.enquiries FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own enquiry follow ups" ON public.enquiry_follow_ups;
CREATE POLICY "Users can manage own enquiry follow ups" ON public.enquiry_follow_ups FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 6.8 Todos, Notifications, Referrals, Wallet & WhatsApp Templates
DROP POLICY IF EXISTS "Users can manage own todos" ON public.todos;
CREATE POLICY "Users can manage own todos" ON public.todos FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own notifications" ON public.notifications;
CREATE POLICY "Users can manage own notifications" ON public.notifications FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own referrals" ON public.referrals;
CREATE POLICY "Users can view their own referrals" ON public.referrals FOR SELECT TO authenticated USING (auth.uid() = referrer_id OR auth.uid() = referee_id);

DROP POLICY IF EXISTS "Users can view their own wallet transactions" ON public.wallet_transactions;
CREATE POLICY "Users can view their own wallet transactions" ON public.wallet_transactions FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own whatsapp templates" ON public.whatsapp_template_customizations;
CREATE POLICY "Users can manage own whatsapp templates" ON public.whatsapp_template_customizations FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 6.9 Store Analytics, Cart Sessions, CMS, Banners, Shipping & Requests
DROP POLICY IF EXISTS "Allow public inserts on store_analytics" ON public.store_analytics;
CREATE POLICY "Allow public inserts on store_analytics" ON public.store_analytics FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Sellers can view own store analytics" ON public.store_analytics;
CREATE POLICY "Sellers can view own store analytics" ON public.store_analytics FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Allow public management of cart sessions" ON public.cart_sessions;
CREATE POLICY "Allow public management of cart sessions" ON public.cart_sessions FOR ALL TO public USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public read access to cms_sections" ON public.cms_sections;
CREATE POLICY "Allow public read access to cms_sections" ON public.cms_sections FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Allow sellers full access to their cms_sections" ON public.cms_sections;
CREATE POLICY "Allow sellers full access to their cms_sections" ON public.cms_sections FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Public read hero banners" ON public.hero_banners;
CREATE POLICY "Public read hero banners" ON public.hero_banners FOR SELECT TO public USING (is_active = true);

DROP POLICY IF EXISTS "Owners manage hero banners" ON public.hero_banners;
CREATE POLICY "Owners manage hero banners" ON public.hero_banners FOR ALL TO authenticated USING (auth.uid() = store_id) WITH CHECK (auth.uid() = store_id);

DROP POLICY IF EXISTS "Public read shipping rates" ON public.shipping_rates;
CREATE POLICY "Public read shipping rates" ON public.shipping_rates FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Owners manage shipping rates" ON public.shipping_rates;
CREATE POLICY "Owners manage shipping rates" ON public.shipping_rates FOR ALL TO authenticated USING (auth.uid() = store_id) WITH CHECK (auth.uid() = store_id);

DROP POLICY IF EXISTS "Sellers can manage own shipping config" ON public.seller_shipping_configs;
CREATE POLICY "Sellers can manage own shipping config" ON public.seller_shipping_configs FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own custom website requests" ON public.custom_website_requests;
CREATE POLICY "Users can manage own custom website requests" ON public.custom_website_requests FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Allow public to insert leads" ON public.landing_popup_leads;
CREATE POLICY "Allow public to insert leads" ON public.landing_popup_leads FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Allow admins to view leads" ON public.landing_popup_leads;
CREATE POLICY "Allow admins to view leads" ON public.landing_popup_leads FOR SELECT TO authenticated USING (true);

-- 6.10 Auth, Security Sessions & System Logs (Service-Role Protected)
DROP POLICY IF EXISTS "Service role full access on auth_otps" ON public.auth_otps;
CREATE POLICY "Service role full access on auth_otps" ON public.auth_otps FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access on auth_otp_attempts" ON public.auth_otp_attempts;
CREATE POLICY "Service role full access on auth_otp_attempts" ON public.auth_otp_attempts FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access on email_logs" ON public.email_logs;
CREATE POLICY "Service role full access on email_logs" ON public.email_logs FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access on login_attempts" ON public.login_attempts;
CREATE POLICY "Service role full access on login_attempts" ON public.login_attempts FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "allow inserts only for service role" ON public.signup_ip_log;
CREATE POLICY "allow inserts only for service role" ON public.signup_ip_log FOR INSERT TO service_role WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own sessions" ON public.user_sessions;
CREATE POLICY "Users can view their own sessions" ON public.user_sessions FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own sessions" ON public.user_sessions;
CREATE POLICY "Users can delete their own sessions" ON public.user_sessions FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Service role can insert sessions" ON public.user_sessions;
CREATE POLICY "Service role can insert sessions" ON public.user_sessions FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Service role can update sessions" ON public.user_sessions;
CREATE POLICY "Service role can update sessions" ON public.user_sessions FOR UPDATE TO public USING (true);

DROP POLICY IF EXISTS "Users can manage their security preferences" ON public.security_preferences;
CREATE POLICY "Users can manage their security preferences" ON public.security_preferences FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- SECTION 7: STORAGE BUCKETS & POLICIES (product-images + avatars)
-- ============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('product-images', 'product-images', true),
  ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Authenticated users can upload product images" ON storage.objects;
CREATE POLICY "Authenticated users can upload product images"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Users can update own product images" ON storage.objects;
CREATE POLICY "Users can update own product images"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images' AND auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Users can delete own product images" ON storage.objects;
CREATE POLICY "Users can delete own product images"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'product-images' AND (auth.uid())::text = (storage.foldername(name))[1]);

DROP POLICY IF EXISTS "Public can view avatars" ON storage.objects;
CREATE POLICY "Public can view avatars"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Users can upload their own avatar" ON storage.objects;
CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = (auth.uid())::text);

DROP POLICY IF EXISTS "Users can update their own avatar" ON storage.objects;
CREATE POLICY "Users can update their own avatar"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = (auth.uid())::text);

DROP POLICY IF EXISTS "Users can delete their own avatar" ON storage.objects;
CREATE POLICY "Users can delete their own avatar"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = (auth.uid())::text);

-- ============================================================================
-- SECTION 8: REQUIRED SLATEDUO SUBSCRIPTION PLANS SEED DATA
-- (REQUIRED so create_default_subscription() works on the very first signup!)
-- ============================================================================
INSERT INTO public.subscription_plans (
  name, display_name, price, offer_price, currency, billing_period, order_limit, tag_line, features, is_active
)
VALUES
  (
    'free',
    'Slateduo Starter (Free)',
    0,
    NULL,
    'INR',
    'monthly',
    25,
    'Launch your Slateduo store free — 0% order commission',
    '["Instant Storefront (yourshop.slateduo.com)", "Up to 25 Orders / month", "Up to 20 Products", "30 CRM Enquiries", "WhatsApp Order Checkout"]'::jsonb,
    true
  ),
  (
    'beginner',
    'Slateduo Booster',
    299,
    NULL,
    'INR',
    'monthly',
    50,
    'Ideal for festival spikes & growing sellers',
    '["50 Orders / month", "30 Products & Variants", "100 CRM Enquiries", "Automated Invoices & Profit Tracking", "0% Order Commission"]'::jsonb,
    true
  ),
  (
    'professional',
    'Slateduo Growth Pro',
    999,
    699,
    'INR',
    'monthly',
    NULL,
    'Custom domain, 1-click couriers & unlimited scale',
    '["Unlimited Orders & Products", "Own Custom Domain (yourbrand.com) + Free SSL", "Own Razorpay & Direct UPI", "1-Click Shiprocket & India Post Dispatch", "Full Invoices, Expenses & Real Net Profit"]'::jsonb,
    true
  ),
  (
    'business',
    'Slateduo Autopilot AI',
    1999,
    NULL,
    'INR',
    'monthly',
    NULL,
    'You bring the customers. Slateduo runs the business 24/7.',
    '["Everything in Growth Pro", "24/7 Natural Multilingual WhatsApp AI Sales Agent", "Live Stock & Variant AI Checks", "Auto-CRM Enquiry Follow-Ups", "Headless Commerce API & Priority Support"]'::jsonb,
    true
  )
ON CONFLICT (name) DO NOTHING;

-- ============================================================================
-- SECTION 9: ENABLE SUPABASE REALTIME FOR LIVE DASHBOARD & NOTIFICATIONS
-- ============================================================================
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['notifications', 'orders', 'customers', 'enquiries'] LOOP
    IF NOT EXISTS (
      SELECT 1
      FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime'
        AND schemaname = 'public'
        AND tablename = tbl
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', tbl);
    END IF;
  END LOOP;
END $$;

-- ============================================================================
-- SECTION 10: RELOAD POSTGREST SCHEMA CACHE
-- ============================================================================
NOTIFY pgrst, 'reload schema';
