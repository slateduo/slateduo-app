import { EmailTemplate } from './types'

export interface OrderItemDetail {
  name: string
  quantity: number
  price: number
  image?: string | null
}

export interface NewOrderEmailData {
  orderId: string
  resellerName: string
  storeName: string
  customerName: string
  customerPhone: string
  customerEmail?: string | null
  shippingAddress: string
  paymentMethod: string
  items: OrderItemDetail[]
  subtotal: number
  shippingFee: number
  total: number
  orderNotes?: string | null
}

// 🌐 Production Public Base URL (never emit localhost URLs into emails — Gmail/Outlook cannot fetch localhost)
function resolvePublicEmailUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_APP_URL || '').trim().replace(/\/+$/, '')
  if (!raw || raw.includes('localhost') || raw.includes('127.0.0.1') || !raw.startsWith('https://')) {
    return 'https://www.slateduo.com'
  }
  if (raw === 'https://slateduo.com') return 'https://www.slateduo.com'
  return raw
}

const APP_URL = resolvePublicEmailUrl()
const LOGO_URL = `${APP_URL}/icons/icon-192x192.png`

/**
 * Reusable Monochrome Luxury header for all Slateduo transactional emails
 */
const BRAND_HEADER = `
  <!-- Top Architectural Obsidian Bar -->
  <tr>
    <td style="height: 4px; background-color: #09090B;"></td>
  </tr>

  <!-- Brand Header -->
  <tr>
    <td style="padding: 20px 24px; background-color: #ffffff; border-bottom: 1px solid #E4E4E7;">
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr>
          <td style="vertical-align: middle; padding-right: 12px;">
            <table role="presentation" border="0" cellpadding="0" cellspacing="0">
              <tr>
                <td style="vertical-align: middle; padding-right: 12px; width: 42px;">
                  <img src="${LOGO_URL}" alt="Slateduo" width="42" height="42" style="display: block; border: 1px solid #27272A; outline: none; text-decoration: none; width: 42px; height: 42px; min-width: 42px; max-width: 42px; border-radius: 10px; background-color: #09090B;" />
                </td>
                <td style="vertical-align: middle; border-left: 1px solid #E4E4E7; padding-left: 12px;">
                  <span style="font-size: 20px; font-weight: 700; color: #09090B; letter-spacing: -0.5px; display: block; line-height: 1.1; white-space: nowrap; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, sans-serif;">Slateduo</span>
                  <span style="font-size: 9px; font-weight: 600; color: #71717A; text-transform: uppercase; letter-spacing: 1.4px; margin-top: 3px; display: block; line-height: 1.2;">Run as a Duo</span>
                </td>
              </tr>
            </table>
          </td>
          <td style="text-align: right; vertical-align: middle;">
            <span style="display: inline-block; background-color: #F7F7F8; border: 1px solid #E4E4E7; color: #09090B; font-size: 9px; font-weight: 600; padding: 5px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.8px; white-space: nowrap;">
              Official Notice
            </span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
`

/**
 * Standardized Footer for all Slateduo emails
 */
const BRAND_FOOTER = `
  <tr>
    <td style="background-color: #050708; padding: 32px 32px 28px 32px; text-align: center; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr>
          <td style="text-align: center; padding-bottom: 14px;">
            <span style="font-size: 20px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.5px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">Slateduo</span>
          </td>
        </tr>
        <tr>
          <td style="text-align: center; padding-bottom: 16px;">
            <a href="${APP_URL}/dashboard" style="color: #8E9599; text-decoration: none; font-size: 12px; font-weight: 500; margin: 0 10px;">Dashboard</a>
            <span style="color: #3F3F46;">•</span>
            <a href="${APP_URL}/contact" style="color: #8E9599; text-decoration: none; font-size: 12px; font-weight: 500; margin: 0 10px;">Help Center</a>
            <span style="color: #3F3F46;">•</span>
            <a href="${APP_URL}/privacy-policy" style="color: #8E9599; text-decoration: none; font-size: 12px; font-weight: 500; margin: 0 10px;">Privacy Policy</a>
          </td>
        </tr>
        <tr>
          <td style="text-align: center;">
            <p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 600; color: #D4D4D8;">
              Slateduo — You bring the customers. Slateduo runs the business.
            </p>
            <p style="margin: 0; font-size: 11px; color: #71717A; line-height: 1.5;">
              Need help? Write to <a href="mailto:info.slateduo@gmail.com" style="color: #FFFFFF; text-decoration: underline;">info.slateduo@gmail.com</a>.<br/>
              © ${new Date().getFullYear()} Slateduo. All rights reserved.
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
`

export const templates = {
  // ─── 📦 NEW ORDER ALERT (FOR STORE OWNERS) ────────────────────────────────
  newOrderResellerAlert: (data: NewOrderEmailData): EmailTemplate => {
    const itemsHtml = data.items
      .map(
        (item) => `
        <tr>
          <td style="padding: 14px 0; border-bottom: 1px solid #f1f5f9; vertical-align: top;">
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
              <tr>
                <td style="vertical-align: top;">
                  <div style="font-size: 14px; font-weight: 800; color: #090D16; line-height: 1.3;">${item.name}</div>
                  <div style="font-size: 12px; font-weight: 600; color: #475569; margin-top: 4px;">
                    Quantity: <span style="color: #090D16; font-weight: 700;">${item.quantity}</span> × ₹${item.price.toLocaleString('en-IN')}
                  </div>
                </td>
                <td style="text-align: right; vertical-align: top; width: 100px;">
                  <div style="font-size: 15px; font-weight: 900; color: #090D16;">
                    ₹${(item.quantity * item.price).toLocaleString('en-IN')}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `
      )
      .join('')

    return {
      subject: `📦 NEW ORDER RECEIVED! #${data.orderId.slice(0, 8).toUpperCase()} for ${data.storeName} (₹${data.total.toLocaleString('en-IN')})`,
      text: `CONGRATULATIONS ${data.resellerName.toUpperCase()}!\n\nYou received a new order on ${data.storeName}.\n\nOrder ID: #${data.orderId}\nCustomer: ${data.customerName} (${data.customerPhone})\nTotal Amount: ₹${data.total}\nPayment Method: ${data.paymentMethod.toUpperCase()}\n\nView details: ${APP_URL}/orders`,
      html: `
        <div style="background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 36px 12px; width: 100%; box-sizing: border-box;">
          <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 16px 40px -8px rgba(9, 13, 22, 0.12);">
            ${BRAND_HEADER}

            <!-- Main Order Banner -->
            <tr>
              <td style="padding: 32px 32px 24px 32px;">
                <div style="background-color: #09090B; border-radius: 14px; padding: 24px; color: #ffffff; text-align: center;">
                  <div style="font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: #8E9599; margin-bottom: 6px;">
                    NEW ORDER CONFIRMED
                  </div>
                  <div style="font-size: 28px; font-weight: 700; letter-spacing: -0.5px; color: #FFFFFF;">
                    ₹${data.total.toLocaleString('en-IN')}
                  </div>
                  <div style="font-size: 12px; font-weight: 600; color: #D4D4D8; margin-top: 8px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); display: inline-block; padding: 4px 14px; border-radius: 20px;">
                    Order #${data.orderId.slice(0, 8).toUpperCase()} • ${data.storeName}
                  </div>
                </div>

                <p style="margin: 24px 0 20px 0; font-size: 15px; color: #3F3F46; line-height: 1.6;">
                  Hello <strong>${data.resellerName}</strong>,<br/>
                  Congratulations! A new order has been placed on your storefront <strong>${data.storeName}</strong>. Please start processing it immediately.
                </p>

                <!-- Customer Details Card -->
                <div style="background-color: #F7F7F8; border: 1px solid #E4E4E7; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                  <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #09090B; letter-spacing: 1.2px; margin-bottom: 12px;">
                    CUSTOMER &amp; SHIPPING DETAILS
                  </div>
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td style="font-size: 13px; color: #52525B; padding-bottom: 8px; width: 130px; font-weight: 500;">Customer Name:</td>
                      <td style="font-size: 13px; font-weight: 700; color: #09090B; padding-bottom: 8px;">${data.customerName}</td>
                    </tr>
                    <tr>
                      <td style="font-size: 13px; color: #52525B; padding-bottom: 8px; font-weight: 500;">Phone Number:</td>
                      <td style="font-size: 13px; font-weight: 700; color: #09090B; padding-bottom: 8px;">
                        <a href="tel:${data.customerPhone}" style="color: #09090B; text-decoration: underline;">${data.customerPhone}</a>
                      </td>
                    </tr>
                    ${
                      data.customerEmail
                        ? `
                    <tr>
                      <td style="font-size: 13px; color: #52525B; padding-bottom: 8px; font-weight: 500;">Email Address:</td>
                      <td style="font-size: 13px; font-weight: 700; color: #09090B; padding-bottom: 8px;">${data.customerEmail}</td>
                    </tr>
                    `
                        : ''
                    }
                    <tr>
                      <td style="font-size: 13px; color: #52525B; vertical-align: top; padding-top: 4px; font-weight: 500;">Shipping Address:</td>
                      <td style="font-size: 13px; font-weight: 600; color: #09090B; vertical-align: top; padding-top: 4px; line-height: 1.5; background: #ffffff; padding: 8px 12px; border-radius: 8px; border: 1px solid #E4E4E7;">
                        ${data.shippingAddress}
                      </td>
                    </tr>
                  </table>
                </div>

                <!-- Ordered Items Summary -->
                <div style="background-color: #ffffff; border: 1px solid #E4E4E7; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                  <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #52525B; letter-spacing: 1.2px; margin-bottom: 14px; border-bottom: 1px solid #E4E4E7; padding-bottom: 8px;">
                    ORDERED ITEMS (${data.items.length})
                  </div>
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                    ${itemsHtml}
                  </table>

                  <!-- Financial Breakdown -->
                  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-top: 16px; border-top: 1px solid #E4E4E7; padding-top: 12px;">
                    <tr>
                      <td style="font-size: 13px; color: #52525B; padding-top: 4px; font-weight: 500;">Item Subtotal:</td>
                      <td style="font-size: 13px; font-weight: 600; color: #09090B; text-align: right; padding-top: 4px;">₹${data.subtotal.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr>
                      <td style="font-size: 13px; color: #52525B; padding-top: 6px; font-weight: 500;">Shipping Charges:</td>
                      <td style="font-size: 13px; font-weight: 600; color: #09090B; text-align: right; padding-top: 6px;">
                        ${data.shippingFee === 0 ? 'FREE SHIPPING' : `₹${data.shippingFee}`}
                      </td>
                    </tr>
                    <tr>
                      <td style="font-size: 16px; font-weight: 700; color: #09090B; padding-top: 12px; border-top: 1px solid #E4E4E7;">Grand Total:</td>
                      <td style="font-size: 20px; font-weight: 700; color: #09090B; text-align: right; padding-top: 12px; border-top: 1px solid #E4E4E7;">₹${data.total.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr>
                      <td style="font-size: 12px; color: #52525B; padding-top: 8px; font-weight: 500;">Payment Mode:</td>
                      <td style="font-size: 12px; font-weight: 700; color: #09090B; text-transform: uppercase; text-align: right; padding-top: 8px;">
                        <span style="background: #F7F7F8; color: #09090B; padding: 3px 10px; border-radius: 12px; border: 1px solid #E4E4E7;">${data.paymentMethod}</span>
                      </td>
                    </tr>
                  </table>
                </div>

                <!-- High-Impact Action Button -->
                <div style="text-align: center; margin-top: 32px; margin-bottom: 8px;">
                  <a href="${APP_URL}/orders" style="background-color: #09090B; color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 9999px; font-weight: 600; font-size: 14px; display: inline-block; letter-spacing: -0.1px;">
                    Process Order in Dashboard →
                  </a>
                </div>

              </td>
            </tr>

            ${BRAND_FOOTER}
          </table>
        </div>
      `,
    }
  },

  // ─── 🔑 PROFESSIONAL OTP VERIFICATION EMAIL ──────────────────────────────
  otpCode: (otp: string): EmailTemplate => ({
    subject: `Your Slateduo verification code is ${otp}`,
    text: `Your Slateduo verification code is: ${otp}. This code is valid for 5 minutes. Do not share this code with anyone.`,
    html: `
      <div style="background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 40px 16px; width: 100%; box-sizing: border-box;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 520px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(9, 13, 22, 0.06);">
          <tr>
            <td style="height: 4px; background-color: #09090B;"></td>
          </tr>
          <!-- Header -->
          <tr>
            <td style="padding: 28px 32px; border-bottom: 1px solid #E4E4E7;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align: middle; padding-right: 10px; width: 36px;">
                    <img src="${LOGO_URL}" alt="Slateduo" width="36" height="36" style="display: block; border: 1px solid #27272A; width: 36px; height: 36px; min-width: 36px; max-width: 36px; border-radius: 8px; background-color: #09090B;" />
                  </td>
                  <td style="vertical-align: middle;">
                    <span style="font-size: 19px; font-weight: 700; color: #09090B; letter-spacing: -0.4px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">Slateduo</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px; text-align: left;">
              <h1 style="margin: 0 0 14px 0; font-size: 22px; font-weight: 700; color: #09090B; letter-spacing: -0.4px; line-height: 1.3;">
                Verification Code
              </h1>

              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.6; color: #52525B;">
                Use the verification code below to complete your sign-in to Slateduo.
              </p>

              <!-- OTP Code Block -->
              <div style="background-color: #F7F7F8; border: 1px solid #E4E4E7; border-radius: 10px; padding: 24px 16px; margin-bottom: 24px; text-align: center;">
                <div style="font-size: 11px; font-weight: 600; text-transform: uppercase; color: #71717A; letter-spacing: 1.5px; margin-bottom: 10px;">
                  ONE-TIME SECURITY CODE
                </div>
                <div style="font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Monaco, monospace; font-size: 36px; font-weight: 700; color: #09090B; letter-spacing: 10px; line-height: 1; padding-left: 10px;">
                  ${otp}
                </div>
                <div style="margin-top: 14px; font-size: 12px; font-weight: 500; color: #52525B;">
                  This code expires in 5 minutes
                </div>
              </div>

              <!-- Information Callout Box -->
              <div style="background-color: #F7F7F8; border: 1px solid #E4E4E7; border-radius: 8px; padding: 14px 16px; margin-bottom: 20px;">
                <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #52525B;">
                  <strong style="color: #09090B;">Security Notice:</strong> Never share this code with anyone. Slateduo staff will never ask for your verification code.
                </p>
              </div>

              <p style="margin: 0; font-size: 12px; color: #71717A; line-height: 1.5;">
                If you did not request this verification code, you can safely ignore this email.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; background-color: #050708; text-align: center;">
              <p style="margin: 0 0 4px 0; font-size: 12px; font-weight: 600; color: #D4D4D8;">
                Slateduo — Autonomous Business Operations Platform
              </p>
              <p style="margin: 0; font-size: 11px; color: #8E9599;">
                This is an automated security email sent to your account.<br/>
                © ${new Date().getFullYear()} Slateduo. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </div>
    `,
  }),

  // ─── 🚀 SUBSCRIPTION CONFIRMATION EMAIL ────────────────────────────────────
  subscriptionConfirmation: (userName: string, planName: string, endDate: string): EmailTemplate => ({
    subject: `🎉 Subscription Active! Welcome to Slateduo ${planName}`,
    text: `Hello ${userName},\n\nThank you for subscribing to the ${planName} plan! Your subscription is active until ${endDate}.\n\nPlease find your contract note attached.\n\nBest regards,\nThe Slateduo Team`,
    html: `
      <div style="background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 36px 12px; width: 100%; box-sizing: border-box;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 16px 40px -8px rgba(9, 13, 22, 0.1);">
          ${BRAND_HEADER}

          <tr>
            <td style="padding: 36px;">
              <div style="text-align: center; margin-bottom: 24px;">
                <h2 style="margin: 0; font-size: 24px; font-weight: 700; color: #09090B;">Subscription Confirmed</h2>
                <div style="font-size: 13px; font-weight: 600; color: #71717A; margin-top: 4px;">Welcome to ${planName}</div>
              </div>
              
              <p style="margin: 0 0 16px 0; font-size: 15px; color: #3F3F46; line-height: 1.6;">Hello <strong>${userName}</strong>,</p>
              <p style="margin: 0 0 20px 0; font-size: 15px; color: #3F3F46; line-height: 1.6;">Thank you for upgrading your business. Your subscription to the <strong style="color: #09090B;">${planName}</strong> plan is now active.</p>

              <div style="background-color: #F7F7F8; border: 1px solid #E4E4E7; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td style="font-size: 13px; color: #52525B; font-weight: 500;">Activated Plan:</td>
                    <td style="font-size: 14px; color: #09090B; font-weight: 700; text-align: right;">${planName}</td>
                  </tr>
                  <tr>
                    <td style="font-size: 13px; color: #52525B; font-weight: 500; padding-top: 10px;">Validity Until:</td>
                    <td style="font-size: 14px; color: #09090B; font-weight: 700; text-align: right; padding-top: 10px;">${endDate}</td>
                  </tr>
                </table>
              </div>

              <p style="margin: 0 0 24px 0; font-size: 13px; color: #52525B; line-height: 1.5;">Your official contract note / tax invoice is attached to this email for your financial records.</p>
              
              <div style="text-align: center; margin-top: 28px;">
                <a href="${APP_URL}/dashboard" style="background-color: #09090B; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 9999px; font-weight: 600; font-size: 14px; display: inline-block;">
                  Launch Dashboard →
                </a>
              </div>
            </td>
          </tr>

          ${BRAND_FOOTER}
        </table>
      </div>
    `,
  }),

  // ─── ⏳ SUBSCRIPTION EXPIRY REMINDER ──────────────────────────────────────
  subscriptionReminder: (userName: string, daysLeft: number, endDate: string): EmailTemplate => ({
    subject: `⚠️ Action Required: Your Slateduo Subscription Expires in ${daysLeft} Days`,
    text: `Hello ${userName},\n\nYour Slateduo subscription will expire in ${daysLeft} days on ${endDate}. Please renew to prevent service interruption.\n\nRenew Now: ${APP_URL}/billing\n\nRegards,\nThe Slateduo Team`,
    html: `
      <div style="background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 36px 12px; width: 100%; box-sizing: border-box;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 16px 40px -8px rgba(9, 13, 22, 0.1);">
          ${BRAND_HEADER}

          <tr>
            <td style="padding: 36px; text-align: center;">
              <div style="margin: 0 auto 16px auto; width: 60px; height: 60px; background-color: #fffbe6; border: 1px solid #fef08a; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;">
                <span style="font-size: 28px; line-height: 60px;">⏳</span>
              </div>
              <h2 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #09090B;">Subscription Expiring Soon</h2>
              <p style="margin: 0 0 20px 0; font-size: 15px; color: #3F3F46; line-height: 1.6;">Hello <strong>${userName}</strong>,</p>
              <p style="margin: 0 0 24px 0; font-size: 14px; color: #52525B; line-height: 1.6;">
                Your subscription will expire in <strong style="color: #09090B; font-size: 16px;">${daysLeft} days</strong> on <strong>${endDate}</strong>. Renew today to keep your store running on autopilot without interruptions.
              </p>
              
              <div style="margin-bottom: 28px;">
                <a href="${APP_URL}/billing" style="background-color: #09090B; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 9999px; font-weight: 600; font-size: 14px; display: inline-block;">
                  Renew Subscription Now →
                </a>
              </div>
            </td>
          </tr>

          ${BRAND_FOOTER}
        </table>
      </div>
    `,
  }),

  // ─── 💬 ENQUIRY ALERT ──────────────────────────────────────────────────────
  enquiryAlert: (userName: string, unreadCount: number): EmailTemplate => ({
    subject: `💬 You have ${unreadCount} new customer enquiries on Slateduo`,
    text: `Hello ${userName},\n\nYou have ${unreadCount} enquiries waiting for your response. Please check your dashboard.\n\nView Enquiries: ${APP_URL}/enquiries\n\nRegards,\nThe Slateduo Team`,
    html: `
      <div style="background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 36px 12px; width: 100%; box-sizing: border-box;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 16px 40px -8px rgba(9, 13, 22, 0.1);">
          ${BRAND_HEADER}

          <tr>
            <td style="padding: 36px; text-align: center;">
              <h2 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #09090B;">Customer Enquiries Waiting</h2>
              <p style="margin: 0 0 16px 0; font-size: 15px; color: #3F3F46;">Hello <strong>${userName}</strong>,</p>
              <p style="margin: 0 0 24px 0; font-size: 14px; color: #52525B;">
                You have <strong style="color: #09090B; font-size: 16px;">${unreadCount}</strong> pending customer enquiries waiting for your response. Responding quickly increases store conversions.
              </p>
              <div style="margin-bottom: 20px;">
                <a href="${APP_URL}/enquiries" style="background-color: #09090B; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 9999px; font-weight: 600; font-size: 14px; display: inline-block;">
                  View &amp; Reply Enquiries →
                </a>
              </div>
            </td>
          </tr>

          ${BRAND_FOOTER}
        </table>
      </div>
    `,
  }),

  // ─── 🔔 GENERIC ORDER ALERT ───────────────────────────────────────────────
  orderAlert: (userName: string, pendingCount: number): EmailTemplate => ({
    subject: `Start Processing: You have ${pendingCount} new orders`,
    text: `Hello ${userName},\n\nYou have ${pendingCount} pending orders waiting for processing. Please check your dashboard to avoid delays.\n\nProcess Orders: ${APP_URL}/orders\n\nRegards,\nThe Slateduo Team`,
    html: `
      <div style="background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 36px 12px; width: 100%; box-sizing: border-box;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 16px 40px -8px rgba(9, 13, 22, 0.1);">
          ${BRAND_HEADER}

          <tr>
            <td style="padding: 36px; text-align: center;">
              <h2 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #09090B;">Action Required: New Orders</h2>
              <p style="margin: 0 0 16px 0; font-size: 15px; color: #3F3F46;">Hello <strong>${userName}</strong>,</p>
              <p style="margin: 0 0 24px 0; font-size: 14px; color: #52525B;">
                You have <strong style="color: #09090B; font-size: 16px;">${pendingCount}</strong> pending orders waiting to be processed.
              </p>
              <div style="margin-bottom: 20px;">
                <a href="${APP_URL}/orders" style="background-color: #09090B; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 9999px; font-weight: 600; font-size: 14px; display: inline-block;">
                  Process Orders Now →
                </a>
              </div>
            </td>
          </tr>

          ${BRAND_FOOTER}
        </table>
      </div>
    `,
  }),

  // ─── 🔐 PROFESSIONAL PASSWORD RESET EMAIL ──────────────────────────────────
  passwordReset: (resetLink: string): EmailTemplate => ({
    subject: `Reset your Slateduo password`,
    text: `We received a request to reset your Slateduo password.\n\nReset your password using the link below:\n${resetLink}\n\nThis link is valid for 60 minutes. If you did not request this, please ignore this email.`,
    html: `
      <div style="background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 40px 16px; width: 100%; box-sizing: border-box;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 520px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(9, 13, 22, 0.06);">
          <tr>
            <td style="height: 4px; background-color: #09090B;"></td>
          </tr>
          <!-- Header -->
          <tr>
            <td style="padding: 28px 32px; border-bottom: 1px solid #E4E4E7;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align: middle; padding-right: 10px; width: 36px;">
                    <img src="${LOGO_URL}" alt="Slateduo" width="36" height="36" style="display: block; border: 1px solid #27272A; width: 36px; height: 36px; min-width: 36px; max-width: 36px; border-radius: 8px; background-color: #09090B;" />
                  </td>
                  <td style="vertical-align: middle;">
                    <span style="font-size: 19px; font-weight: 700; color: #09090B; letter-spacing: -0.4px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">Slateduo</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px; text-align: left;">
              <h1 style="margin: 0 0 14px 0; font-size: 22px; font-weight: 700; color: #09090B; letter-spacing: -0.4px; line-height: 1.3;">
                Reset your password
              </h1>

              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.6; color: #52525B;">
                We received a request to reset the password for your Slateduo account. Click the button below to set a new password.
              </p>

              <!-- Action Button -->
              <div style="margin: 0 0 28px 0;">
                <a href="${resetLink}" style="background-color: #09090B; color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 9999px; font-weight: 600; font-size: 14px; display: inline-block; letter-spacing: -0.1px;">
                  Reset Password
                </a>
              </div>

              <!-- Information Callout Box -->
              <div style="background-color: #F7F7F8; border: 1px solid #E4E4E7; border-radius: 8px; padding: 14px 16px; margin-bottom: 24px;">
                <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #52525B;">
                  <strong style="color: #09090B;">Security Note:</strong> This password reset link is valid for 60 minutes. If you did not request a password reset, you can safely ignore this email — your account remains secure.
                </p>
              </div>

              <!-- Plain Text Link -->
              <div style="border-top: 1px solid #E4E4E7; padding-top: 18px;">
                <p style="margin: 0 0 6px 0; font-size: 12px; color: #71717A;">
                  If you're having trouble clicking the button, copy and paste the URL below into your browser:
                </p>
                <p style="margin: 0; font-size: 12px; line-height: 1.4; word-break: break-all;">
                  <a href="${resetLink}" style="color: #09090B; text-decoration: underline;">${resetLink}</a>
                </p>
              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; background-color: #050708; text-align: center;">
              <p style="margin: 0 0 4px 0; font-size: 12px; font-weight: 600; color: #D4D4D8;">
                Slateduo — Autonomous Business Operations Platform
              </p>
              <p style="margin: 0; font-size: 11px; color: #8E9599;">
                This is an automated security email sent to your account.<br/>
                © ${new Date().getFullYear()} Slateduo. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </div>
    `,
  }),
}
