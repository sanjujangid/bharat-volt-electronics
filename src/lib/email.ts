/**
 * Email Service for Bharat Volt Electronics
 * Uses Resend (recommended) — falls back to console log in dev
 *
 * Install Resend: npm install resend
 * Configure: RESEND_API_KEY in .env.local
 */

interface EmailOptions {
  to: string | string[]
  subject: string
  html: string
  text?: string
  replyTo?: string
}

async function sendEmail(opts: EmailOptions): Promise<boolean> {
  const from = process.env.EMAIL_FROM ?? 'Bharat Volt <noreply@bharatvolt.com>'

  // Development — log to console
  if (process.env.NODE_ENV === 'development' && !process.env.RESEND_API_KEY) {
    console.log('\n📧 [Email Dev Log]')
    console.log(`  To: ${Array.isArray(opts.to) ? opts.to.join(', ') : opts.to}`)
    console.log(`  Subject: ${opts.subject}`)
    console.log(`  Body preview: ${opts.html.replace(/<[^>]+>/g, '').slice(0, 120)}...`)
    return true
  }

  if (!process.env.RESEND_API_KEY) {
    console.warn('[Email] RESEND_API_KEY not set — email not sent')
    return false
  }

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    await resend.emails.send({
      from,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      replyTo: opts.replyTo,
    })
    return true
  } catch (err) {
    console.error('[Email] Send failed:', err)
    return false
  }
}

// ── Email Templates ────────────────────────────────

function baseTemplate(content: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Bharat Volt Electronics</title>
  <style>
    body { margin:0; padding:0; background:#f4f4f0; font-family:'Segoe UI',Helvetica,Arial,sans-serif; color:#1a1a2e; }
    .wrapper { max-width:600px; margin:0 auto; padding:24px 16px; }
    .card { background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 4px 20px rgba(10,31,68,0.08); }
    .header { background:var(--primary); padding:28px 32px; }
    .header-title { color:#ffffff; font-size:22px; font-weight:700; margin:0; }
    .header-sub { color:rgba(255,255,255,0.6); font-size:13px; margin:4px 0 0; }
    .accent { color:#C9A84C; }
    .body { padding:32px; }
    .footer { padding:20px 32px; background:#f9f9f7; border-top:1px solid #e8e8e4; }
    .footer p { margin:0; font-size:12px; color:#888; line-height:1.6; }
    .btn { display:inline-block; background:var(--primary); color:#ffffff !important; padding:12px 28px; border-radius:10px; text-decoration:none; font-weight:600; font-size:14px; margin:8px 0; }
    .btn-gold { background:#C9A84C; color:var(--primary) !important; }
    .badge { display:inline-block; background:#C9A84C22; color:#A8843A; border:1px solid #C9A84C44; border-radius:20px; padding:3px 12px; font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; }
    .divider { border:none; border-top:1px solid #e8e8e4; margin:24px 0; }
    .table { width:100%; border-collapse:collapse; font-size:14px; }
    .table th { text-align:left; padding:8px 12px; background:#f4f4f0; color:#666; font-size:12px; text-transform:uppercase; letter-spacing:0.05em; }
    .table td { padding:10px 12px; border-bottom:1px solid #f0f0ec; }
    .table tr:last-child td { border-bottom:none; }
    .total-row td { font-weight:700; font-size:16px; background:#f9f9f7; }
    h1 { font-size:24px; margin:0 0 8px; }
    h2 { font-size:18px; margin:0 0 16px; color:var(--primary); }
    p { font-size:14px; line-height:1.7; margin:0 0 16px; color:#444; }
  </style>
</head>
<body>
<div class="wrapper">
  <div class="card">
    <div class="header">
      <p class="header-title">⚡ Bharat <span class="accent">Volt</span></p>
      <p class="header-sub">Premium Electronics for Every Indian Home</p>
    </div>
    <div class="body">${content}</div>
    <div class="footer">
      <p>
        You're receiving this email from Bharat Volt Electronics Pvt. Ltd.<br>
        Jaipur, Rajasthan — 302001 · India<br>
        <a href="https://bharatvolt.com" style="color:#C9A84C;">bharatvolt.com</a> ·
        <a href="mailto:support@bharatvolt.com" style="color:#C9A84C;">support@bharatvolt.com</a>
      </p>
    </div>
  </div>
</div>
</body>
</html>`
}

// ── Order Confirmation ─────────────────────────────
export async function sendOrderConfirmation(params: {
  to: string
  name: string
  orderNumber: string
  orderId: string
  items: { name: string; quantity: number; price: number }[]
  subtotal: number
  shippingCharge: number
  discount: number
  total: number
  estimatedDelivery: string
}) {
  const itemsHtml = params.items.map(item => `
    <tr>
      <td>${item.name}</td>
      <td style="text-align:center">${item.quantity}</td>
      <td style="text-align:right">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
    </tr>`).join('')

  const content = `
    <span class="badge">Order Confirmed</span>
    <h1 style="margin-top:16px">Thank you, ${params.name}! 🎉</h1>
    <p>Your order <strong>#${params.orderNumber}</strong> has been confirmed and is being processed. We'll notify you when it ships.</p>

    <h2>Order Summary</h2>
    <table class="table">
      <thead><tr><th>Product</th><th style="text-align:center">Qty</th><th style="text-align:right">Amount</th></tr></thead>
      <tbody>
        ${itemsHtml}
        <tr><td colspan="2" style="text-align:right;color:#666">Subtotal</td><td style="text-align:right">₹${params.subtotal.toLocaleString('en-IN')}</td></tr>
        <tr><td colspan="2" style="text-align:right;color:#666">Shipping</td><td style="text-align:right">${params.shippingCharge === 0 ? '<span style="color:green">FREE</span>' : `₹${params.shippingCharge}`}</td></tr>
        ${params.discount > 0 ? `<tr><td colspan="2" style="text-align:right;color:green">Discount</td><td style="text-align:right;color:green">-₹${params.discount.toLocaleString('en-IN')}</td></tr>` : ''}
      </tbody>
      <tfoot><tr class="total-row"><td colspan="2" style="text-align:right">Total</td><td style="text-align:right">₹${params.total.toLocaleString('en-IN')}</td></tr></tfoot>
    </table>

    <hr class="divider">
    <p style="color:#666;font-size:13px">📦 Estimated delivery: <strong>${params.estimatedDelivery}</strong></p>

    <div style="text-align:center;margin-top:24px">
      <a href="${process.env.NEXT_PUBLIC_SITE_URL}/orders/${params.orderId}" class="btn btn-gold">Track My Order</a>
    </div>`

  return sendEmail({
    to: params.to,
    subject: `Order Confirmed #${params.orderNumber} — Bharat Volt`,
    html: baseTemplate(content),
  })
}

// ── Shipment Notification ─────────────────────────
export async function sendShipmentNotification(params: {
  to: string
  name: string
  orderNumber: string
  orderId: string
  trackingNumber: string
  trackingUrl?: string
  shippingPartner: string
}) {
  const content = `
    <span class="badge">Shipped</span>
    <h1 style="margin-top:16px">Your order is on the way! 🚚</h1>
    <p>Great news, ${params.name}! Your order <strong>#${params.orderNumber}</strong> has been shipped and is heading to you.</p>

    <div style="background:#f4f4f0;border-radius:12px;padding:20px;margin:20px 0">
      <p style="margin:0;font-size:13px;color:#666">Tracking Number</p>
      <p style="margin:4px 0;font-size:18px;font-weight:700;font-family:monospace">${params.trackingNumber}</p>
      <p style="margin:4px 0;font-size:13px;color:#666">Shipping Partner: ${params.shippingPartner}</p>
    </div>

    <div style="text-align:center;margin-top:24px">
      ${params.trackingUrl
        ? `<a href="${params.trackingUrl}" class="btn btn-gold" target="_blank">Track Package</a>`
        : `<a href="${process.env.NEXT_PUBLIC_SITE_URL}/orders/${params.orderId}" class="btn btn-gold">View Order</a>`}
    </div>`

  return sendEmail({
    to: params.to,
    subject: `Shipped! Your order #${params.orderNumber} is on the way — Bharat Volt`,
    html: baseTemplate(content),
  })
}

// ── Welcome Email ─────────────────────────────────
export async function sendWelcomeEmail(params: { to: string; name: string }) {
  const content = `
    <h1>Welcome to Bharat Volt, ${params.name}! ⚡</h1>
    <p>Your account has been created successfully. You now have access to:</p>
    <ul style="font-size:14px;line-height:2;color:#444">
      <li>Order tracking and history</li>
      <li>Exclusive member discounts</li>
      <li>Saved addresses for faster checkout</li>
      <li>Wishlist to save products for later</li>
      <li>Priority customer support</li>
    </ul>
    <div style="text-align:center;margin-top:24px">
      <a href="${process.env.NEXT_PUBLIC_SITE_URL}/products" class="btn btn-gold">Start Shopping</a>
    </div>`

  return sendEmail({
    to: params.to,
    subject: 'Welcome to Bharat Volt Electronics! 🎉',
    html: baseTemplate(content),
  })
}

// ── Password Reset ────────────────────────────────
export async function sendPasswordResetEmail(params: {
  to: string
  name: string
  resetUrl: string
}) {
  const content = `
    <h1>Reset Your Password</h1>
    <p>Hi ${params.name}, we received a request to reset your Bharat Volt account password.</p>
    <p>Click the button below to set a new password. This link expires in <strong>1 hour</strong>.</p>
    <div style="text-align:center;margin:28px 0">
      <a href="${params.resetUrl}" class="btn btn-gold">Reset Password</a>
    </div>
    <p style="font-size:13px;color:#888">If you didn't request a password reset, you can safely ignore this email. Your account remains secure.</p>`

  return sendEmail({
    to: params.to,
    subject: 'Reset your Bharat Volt password',
    html: baseTemplate(content),
  })
}

// ── Low Stock Alert (admin) ───────────────────────
export async function sendLowStockAlert(products: { name: string; slug: string; stockQty: number }[]) {
  const adminEmail = process.env.EMAIL_SUPPORT ?? 'admin@bharatvolt.com'
  const rows = products.map(p => `
    <tr>
      <td>${p.name}</td>
      <td style="text-align:center;color:${p.stockQty === 0 ? 'red' : 'orange'};font-weight:700">
        ${p.stockQty === 0 ? 'OUT OF STOCK' : p.stockQty}
      </td>
    </tr>`).join('')

  const content = `
    <h1>⚠️ Low Stock Alert</h1>
    <p>The following products need restocking:</p>
    <table class="table">
      <thead><tr><th>Product</th><th style="text-align:center">Stock Qty</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div style="text-align:center;margin-top:24px">
      <a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin" class="btn">Go to Admin Panel</a>
    </div>`

  return sendEmail({
    to: adminEmail,
    subject: `⚠️ Low Stock Alert — ${products.length} product(s) need restocking`,
    html: baseTemplate(content),
  })
}

export { sendEmail }
