/**
 * Bharat Volt Electronics — Database Seed
 * Run: npx prisma db seed
 *      OR: npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts
 */

import { PrismaClient, UserRole, PaymentMethod, OrderStatus, PaymentStatus, CouponType } from '@prisma/client'
import { CATEGORIES, AERIXA_PRODUCTS } from '../src/lib/data'

const prisma = new PrismaClient()

// ── Password hash (same algorithm as src/lib/api.ts) ──
async function hashPassword(password: string): Promise<string> {
  const salt = 'seed-static-salt-bv2025'
  const encoder = new TextEncoder()
  const data = encoder.encode(password + salt)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return `${salt}:${hashArray.map(b => b.toString(16).padStart(2, '0')).join('')}`
}

async function main() {
  console.log('🌱  Starting Bharat Volt seed with Aerixa catalog...\n')

  // ── Cleanup ────────────────────────────────────────
  await prisma.orderItem.deleteMany()
  await prisma.orderHistory.deleteMany()
  await prisma.order.deleteMany()
  await prisma.review.deleteMany()
  await prisma.wishlistItem.deleteMany()
  await prisma.session.deleteMany()
  await prisma.address.deleteMany()
  await prisma.newsletter.deleteMany()
  await prisma.coupon.deleteMany()
  await prisma.setting.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.user.deleteMany()
  console.log('✓  Cleared existing data')

  // ── Categories ────────────────────────────────────
  const createdCategories = await Promise.all(
    CATEGORIES.map((c, idx) =>
      prisma.category.create({
        data: {
          name: c.name,
          slug: c.slug,
          description: c.desc,
          icon: c.icon,
          image: `/images/categories/${c.slug}.jpg`,
          metaTitle: `${c.name} Online India | Bharat Volt`,
          metaDesc: `Shop the best ${c.name.toLowerCase()} at unbeatable prices.`,
          sortOrder: idx + 1,
        }
      })
    )
  )
  console.log(`✓  Created ${createdCategories.length} categories`)

  const categoryMap = createdCategories.reduce((acc, cat) => {
    acc[cat.slug] = cat.id
    return acc
  }, {} as Record<string, number>)

  // ── Products ──────────────────────────────────────
  const createdProducts = await Promise.all(
    AERIXA_PRODUCTS.map((p, idx) =>
      prisma.product.create({
        data: {
          name: p.name,
          slug: p.slug,
          description: p.desc,
          longDesc: p.longDesc,
          price: p.price,
          originalPrice: p.orig,
          sku: `ARX-${p.cat === 'chimneys' ? 'CH' : 'GS'}-${1000 + idx}`,
          images: [p.cat === 'chimneys' ? '/images/products/chimney.jpg' : '/images/products/gas-stove.jpg'],
          inStock: p.inStock,
          stockQty: 50,
          featured: idx < 6,
          badge: p.badge || null,
          brand: p.brand,
          warranty: p.warranty,
          features: p.features,
          specifications: p.specs.reduce((acc, spec) => ({ ...acc, [spec.l]: spec.v }), {}),
          tags: [p.cat, p.brand.toLowerCase()],
          metaTitle: `${p.name} | Best Price India`,
          sortOrder: idx + 1,
          salesCount: p.reviews * 3, // Mock sales count based on reviews
          categoryId: categoryMap[p.cat] || categoryMap['accessories'] || Object.values(categoryMap)[0],
        }
      })
    )
  )
  console.log(`✓  Created ${createdProducts.length} products`)

  // ── Users ─────────────────────────────────────────
  const adminPwd = await hashPassword('Admin@BV2025!')
  const userPwd = await hashPassword('User@BV2025!')

  const [superAdmin, admin, customer1] = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Sanjay Jangid', email: 'sanjay@bharatvolt.com',
        passwordHash: adminPwd, role: UserRole.SUPER_ADMIN,
        emailVerified: true, phone: '8796303322',
        avatar: null,
      }
    }),
    prisma.user.create({
      data: {
        name: 'Mukesh Jangir', email: 'mukesh@bharatvolt.com',
        passwordHash: adminPwd, role: UserRole.ADMIN,
        emailVerified: true, phone: '9800000002',
      }
    }),
    prisma.user.create({
      data: {
        name: 'Manish Jangir', email: 'manish@example.com',
        passwordHash: userPwd, role: UserRole.CUSTOMER,
        emailVerified: true, phone: '9876543210',
      }
    }),
  ])
  console.log('✓  Created 3 users')

  // ── Addresses ─────────────────────────────────────
  const addr1 = await prisma.address.create({
    data: {
      userId: customer1.id, label: 'Home', name: 'Rahul Kumar',
      phone: '9876543210', line1: '42 Tonk Road, Vaishali Nagar',
      city: 'Jaipur', state: 'Rajasthan', pincode: '302021', isDefault: true,
    }
  })
  console.log('✓  Created addresses')

  // ── Orders ────────────────────────────────────────
  const firstChimney = createdProducts.find(p => p.tags.includes('chimneys'))!

  await prisma.order.create({
    data: {
      orderNumber: 'BV-2025-00001',
      userId: customer1.id, addressId: addr1.id,
      subtotal: firstChimney.price, shippingCharge: 0, discount: 0, tax: 0, total: firstChimney.price,
      paymentMethod: PaymentMethod.UPI, paymentStatus: PaymentStatus.PAID,
      paymentId: 'UPI202501150001', paymentGateway: 'Razorpay',
      status: OrderStatus.DELIVERED,
      confirmedAt: new Date('2025-03-01'), shippedAt: new Date('2025-03-02'),
      deliveredAt: new Date('2025-03-05'),
      shippingName: 'Rahul Kumar', shippingPhone: '9876543210',
      shippingLine1: '42 Tonk Road, Vaishali Nagar',
      shippingCity: 'Jaipur', shippingState: 'Rajasthan', shippingPincode: '302021',
      items: {
        create: [{
          productId: firstChimney.id, name: firstChimney.name,
          image: firstChimney.images[0], quantity: 1, price: firstChimney.price, total: firstChimney.price,
        }]
      },
      history: {
        create: [
          { status: OrderStatus.PENDING, note: 'Order placed', createdAt: new Date('2025-03-01T09:00:00') },
          { status: OrderStatus.CONFIRMED, note: 'Payment confirmed', createdAt: new Date('2025-03-01T09:15:00') },
          { status: OrderStatus.SHIPPED, note: 'Shipped via DTDC. Tracking: DTDC123456', createdAt: new Date('2025-03-02T14:00:00') },
          { status: OrderStatus.DELIVERED, note: 'Delivered successfully', createdAt: new Date('2025-03-05T11:30:00') },
        ]
      },
    }
  })
  console.log(`✓  Created sample order`)

  // ── Reviews ───────────────────────────────────────
  await prisma.review.create({
    data: {
      productId: firstChimney.id, userId: customer1.id,
      rating: 5, title: 'Excellent chimney!',
      body: 'The suction power is incredible. Highly recommend this Aerixa product.',
      isVerified: true, isApproved: true,
    }
  })
  console.log('✓  Created review')

  // ── Coupons ───────────────────────────────────────
  await prisma.coupon.create({
    data: {
      code: 'BV10', description: '10% off on all orders (minimum ₹2,000)',
      type: CouponType.PERCENTAGE, value: 10,
      minOrderAmount: 2000, maxDiscount: 5000,
      usageLimit: 1000, isActive: true,
      startsAt: new Date('2025-01-01'),
      expiresAt: new Date('2025-12-31'),
    }
  })
  console.log('✓  Created coupon')

  // ── Site Settings ─────────────────────────────────
  const settings = [
    { key: 'site.name', value: 'Bharat Volt Electronics', type: 'string', group: 'general' },
    { key: 'site.tagline', value: 'Premium Electronics for Every Indian Home', type: 'string', group: 'general' },
    { key: 'site.email', value: 'support@bharatvolt.com', type: 'string', group: 'general' },
    { key: 'site.phone', value: '+91-8796303322', type: 'string', group: 'general' },
    { key: 'site.address', value: 'Jaipur, Rajasthan — 302001', type: 'string', group: 'general' },
    { key: 'site.currency', value: 'INR', type: 'string', group: 'general' },
    { key: 'site.maintenanceMode', value: 'false', type: 'boolean', group: 'general' },
  ]

  await Promise.all(settings.map(s => prisma.setting.create({ data: s })))
  console.log(`✓  Created settings`)

  console.log('\n🎉  Seed complete!')
}

main()
  .catch(e => { console.error('❌  Seed failed:', e); process.exit(1) })
  .finally(() => prisma.$disconnect())
