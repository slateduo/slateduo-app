export const PLAN_LIMITS = {
  free: {
    orders: 25,
    enquiries: 30,
    customers: Infinity,
    productImages: 2,
    products: 20,
  },
  beginner: {
    orders: 50,
    enquiries: 100,
    customers: 100,
    productImages: 3,
    products: 30,
  },
  professional: {
    orders: Infinity,
    enquiries: Infinity,
    customers: Infinity,
    productImages: 5,
    products: Infinity,
  },
  business: {
    orders: Infinity,
    enquiries: Infinity,
    customers: Infinity,
    productImages: 10,
    products: Infinity,
  }
} as const;

export type PlanId = keyof typeof PLAN_LIMITS;

export const pricingPlans = [
  {
    id: 'free',
    name: 'free', // Internal key matches subscription_plans.name & PLAN_LIMITS
    display_name: 'Slateduo Starter',
    price: 0,
    interval: 'forever',
    description: 'Launch your Slateduo store free — 0% order commission',
    features: [
      `${PLAN_LIMITS.free.orders} Orders / month`,
      `${PLAN_LIMITS.free.products} Products`,
      'Instant Storefront (yourshop.slateduo.com)',
      `${PLAN_LIMITS.free.enquiries} CRM Enquiries`,
      `${PLAN_LIMITS.free.productImages} Images/product`,
    ],
  },
  {
    id: 'beginner',
    name: 'beginner', // Internal key matches subscription_plans.name & PLAN_LIMITS
    display_name: 'Slateduo Booster',
    price: 299,
    interval: 'month',
    description: 'Ideal for festival spikes & growing sellers',
    features: [
      `${PLAN_LIMITS.beginner.orders} Orders / month`,
      `${PLAN_LIMITS.beginner.products} Products & Variants`,
      `${PLAN_LIMITS.beginner.customers} Customers`,
      `${PLAN_LIMITS.beginner.enquiries} CRM Enquiries`,
      `${PLAN_LIMITS.beginner.productImages} Images/product`,
    ],
  },
  {
    id: 'professional',
    name: 'professional', // Internal key matches subscription_plans.name & PLAN_LIMITS
    display_name: 'Slateduo Growth Pro',
    price: 699,
    interval: 'month',
    description: 'Custom domain, 1-click couriers & unlimited scale',
    popular: true,
    features: [
      'Unlimited Orders & Products',
      'Own Custom Domain + Free SSL',
      'Own Razorpay & Direct UPI',
      '1-Click Shiprocket Dispatch',
      `${PLAN_LIMITS.professional.productImages} Images/product`,
      'Priority Support',
    ],
  },
  {
    id: 'business',
    name: 'business', // Internal key matches subscription_plans.name & PLAN_LIMITS
    display_name: 'Slateduo Autopilot AI',
    price: 1999,
    interval: 'month',
    description: 'You bring the customers. Slateduo runs the business 24/7.',
    features: [
      'Everything in Slateduo Growth Pro',
      '24/7 WhatsApp AI Sales Agent',
      'Live Stock & Variant AI Checks',
      'Headless Commerce API Access',
      'Priority Support',
    ],
  },
]
