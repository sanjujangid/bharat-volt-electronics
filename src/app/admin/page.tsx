import Link from 'next/link'
import { PrismaClient } from '@prisma/client'
import {
  ShoppingCart, Users, Package, TrendingUp, DollarSign,
  Star, AlertTriangle, CheckCircle, Clock, Eye, ArrowRight,
  BarChart3, Zap
} from 'lucide-react'
import { StatCard, StatusBadge } from '../_components/ui'
import { cn } from '@/lib/utils'
import { LiveIndicator } from './live-indicator'

const prisma = new PrismaClient()

// Revenue chart (bar)
function RevenueChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map(d => d.value), 1)
  return (
    <div className="flex items-end gap-1.5 h-32">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
          <div
            className="w-full rounded-t-md bg-[var(--primary)] group-hover:bg-[var(--accent)] transition-colors relative"
            style={{ height: `${Math.max(4, (d.value / max) * 100)}%` }}
          >
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 text-[0.6rem] font-bold text-[var(--fg)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--surface)] px-1.5 py-0.5 rounded shadow-sm border border-[var(--border)]">
              ₹{(d.value / 1000).toFixed(0)}K
            </div>
          </div>
          <span className="text-[0.6rem] text-[var(--fg-muted)] truncate w-full text-center">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export default async function AdminDashboard() {
  // Fetch real data
  const [usersCount, productsCount, ordersCount, pendingCount] = await Promise.all([
    prisma.user.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } })
  ])

  const orders = await prisma.order.findMany({
    select: { total: true }
  })
  const revenue = orders.reduce((sum, o) => sum + o.total, 0)
  const avgOrder = ordersCount > 0 ? revenue / ordersCount : 0

  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: {
      items: { include: { product: true } },
      user: true,
    }
  })

  const lowStockProducts = await prisma.product.findMany({
    where: { stockQty: { lte: 10 } },
    take: 5,
    orderBy: { stockQty: 'asc' }
  })

  const pendingReviews = await prisma.review.findMany({
    where: { isApproved: false },
    take: 3,
    include: { product: true, user: true },
    orderBy: { createdAt: 'desc' }
  })

  // Dummy revenue data for the chart to maintain aesthetics
  const revenueData = [
    { label: 'Apr 1', value: 38000 },
    { label: 'Apr 2', value: 52000 },
    { label: 'Apr 3', value: 41000 },
    { label: 'Apr 4', value: 67000 },
    { label: 'Apr 5', value: 55000 },
    { label: 'Apr 6', value: 89000 },
    { label: 'Apr 7', value: 94000 },
    { label: 'Apr 8', value: 78000 },
    { label: 'Apr 9', value: 112000 },
    { label: 'Apr 10', value: 98000 },
    { label: 'Apr 11', value: 134000 },
    { label: 'Apr 12', value: 118000 },
    { label: 'Apr 13', value: 142000 },
    { label: 'Today', value: 156000 },
  ]

  const categoryData = [
    { name: 'Kitchen Chimneys', value: 55, color: 'var(--primary)' },
    { name: 'Gas Stoves', value: 45, color: 'var(--accent)' },
  ]

  return (
    <div className="space-y-6">
      {/* Live indicator */}
      <div className="flex items-center justify-between">
        <LiveIndicator />
        <div className="flex gap-2">
          {['7d', '30d', '90d', '1y'].map(p => (
            <button key={p} className={cn('text-xs px-3 py-1 rounded-full border transition-all', p === '30d' ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--accent)]')}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Revenue" value={`₹${revenue.toLocaleString('en-IN')}`} sub="Total revenue" trend="up" trendValue="+12%" icon={DollarSign} iconColor="text-[var(--accent)]" iconBg="bg-[var(--accent)]/10" />
        <StatCard title="Orders" value={ordersCount.toLocaleString()} sub="Total orders" trend="up" trendValue="+5%" icon={ShoppingCart} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatCard title="Customers" value={usersCount.toLocaleString()} sub="Registered users" trend="up" trendValue="+10%" icon={Users} iconColor="text-violet-600" iconBg="bg-violet-50" />
        <StatCard title="Products" value={productsCount.toLocaleString()} sub="Active products" trend="neutral" trendValue="—" icon={Package} iconColor="text-emerald-600" iconBg="bg-emerald-50" />
        <StatCard title="Avg. Order" value={`₹${avgOrder.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`} sub="Per order" trend="up" trendValue="+2%" icon={TrendingUp} iconColor="text-green-600" iconBg="bg-green-50" />
        <StatCard title="Pending" value={pendingCount.toLocaleString()} sub="Need attention" trend="neutral" trendValue="—" icon={Clock} iconColor="text-amber-600" iconBg="bg-amber-50" />
      </div>

      {/* Revenue chart + Category breakdown */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card-base p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-[var(--fg)]">Revenue Overview</h2>
              <p className="text-xs text-[var(--fg-muted)]">Daily revenue — last 14 days</p>
            </div>
            <div className="text-right">
              <div className="font-display text-xl font-bold text-[var(--fg)]">₹12.4L</div>
              <div className="text-xs text-green-600 font-medium">↑ 18.4% vs last period</div>
            </div>
          </div>
          <RevenueChart data={revenueData} />
        </div>

        <div className="card-base p-5">
          <h2 className="font-semibold text-[var(--fg)] mb-1">Sales by Category</h2>
          <p className="text-xs text-[var(--fg-muted)] mb-5">Revenue share</p>
          <div className="space-y-3">
            {categoryData.map(cat => (
              <div key={cat.name}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium text-[var(--fg)]">{cat.name}</span>
                  <span className="text-[var(--fg-muted)]">{cat.value}%</span>
                </div>
                <div className="h-1.5 bg-[var(--surface-container-low)] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${cat.value}%`, background: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent orders + alerts */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Recent Orders */}
        <div className="lg:col-span-2 card-base overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
            <h2 className="font-semibold text-[var(--fg)]">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs text-[var(--accent)] font-semibold hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {recentOrders.length === 0 ? (
              <div className="p-5 text-center text-sm text-[var(--fg-muted)]">No orders yet.</div>
            ) : recentOrders.map(order => (
              <div key={order.id} className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--surface-container-low)] transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[var(--fg-muted)]">{order.orderNumber}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <div className="font-medium text-sm text-[var(--fg)] mt-0.5 truncate">{order.user?.name || order.guestEmail || 'Guest'}</div>
                  <div className="text-xs text-[var(--fg-muted)] truncate">{order.items[0]?.name || 'Multiple Items'}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-semibold text-sm text-[var(--fg)]">₹{order.total.toLocaleString('en-IN')}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{new Date(order.createdAt).toLocaleDateString('en-IN')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts panel */}
        <div className="space-y-4">
          {/* Low Stock */}
          <div className="card-base overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <h3 className="font-semibold text-sm text-[var(--fg)]">Low Stock</h3>
              </div>
              <Link href="/admin/products?status=low_stock" className="text-xs text-[var(--accent)] hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {lowStockProducts.length === 0 ? (
                <div className="px-4 py-3 text-xs text-[var(--fg-muted)]">All products well stocked.</div>
              ) : lowStockProducts.map(p => (
                <div key={p.id} className="px-4 py-3">
                  <div className="font-medium text-xs text-[var(--fg)] mb-0.5 truncate">{p.name}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--fg-muted)] font-mono">{p.sku || p.id.toString()}</span>
                    <span className={cn('text-xs font-bold', p.stockQty === 0 ? 'text-red-500' : 'text-amber-500')}>
                      {p.stockQty === 0 ? 'OUT' : `${p.stockQty} left`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending reviews */}
          <div className="card-base overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-500" />
                <h3 className="font-semibold text-sm text-[var(--fg)]">Pending Reviews</h3>
              </div>
              <Link href="/admin/reviews" className="text-xs text-[var(--accent)] hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {pendingReviews.length === 0 ? (
                <div className="px-4 py-3 text-xs text-[var(--fg-muted)]">No pending reviews.</div>
              ) : pendingReviews.map((r) => (
                <div key={r.id} className="px-4 py-3">
                  <div className="font-medium text-xs text-[var(--fg)] mb-0.5 truncate">{r.product.name}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--fg-muted)]">by {r.user.name}</span>
                    <div className="flex gap-0.5">
                      {[...Array(r.rating)].map((_, i) => <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 border-t border-[var(--border)]">
              <Link href="/admin/reviews" className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[var(--primary)] text-white text-xs font-semibold hover:-translate-y-0.5 transition-all shadow-[var(--shadow-sm)]">
                <CheckCircle className="h-3.5 w-3.5" /> Manage Reviews
              </Link>
            </div>
          </div>

          {/* Quick actions */}
          <div className="card-base p-4">
            <h3 className="font-semibold text-sm text-[var(--fg)] mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Add Product', href: '/admin/products/new', icon: Package, color: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100' },
                { label: 'Add Coupon', href: '/admin/coupons/new', icon: TrendingUp, color: 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100' },
                { label: 'Edit Hero', href: '/admin/content/hero', icon: BarChart3, color: 'bg-violet-50 text-violet-600 border-violet-200 hover:bg-violet-100' },
                { label: 'View Store', href: '/', icon: Eye, color: 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100' },
              ].map(a => (
                <Link key={a.label} href={a.href} target={a.href === '/' ? '_blank' : undefined} className={cn('flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold transition-all', a.color)}>
                  <a.icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  {a.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
