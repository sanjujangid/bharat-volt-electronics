'use client'
import { useState } from 'react'
import { TrendingUp, TrendingDown, BarChart3, Users, ShoppingCart, DollarSign, Eye, Package } from 'lucide-react'
import { PageHeader, AdminSelect, StatCard, MiniSparkline, SectionCard } from '../_components/ui'

const REVENUE_DATA = [
  { month:'Oct', revenue:245000, orders:28 },
  { month:'Nov', revenue:312000, orders:35 },
  { month:'Dec', revenue:489000, orders:52 },
  { month:'Jan', revenue:398000, orders:44 },
  { month:'Feb', revenue:512000, orders:58 },
  { month:'Mar', revenue:634000, orders:71 },
  { month:'Apr', revenue:487000, orders:54 },
]

const TOP_PRODUCTS = [
  { name:'KENT Supreme Alkaline RO', sales:234, revenue:4445766, views:1820, convRate:'12.9%' },
  { name:'Faber 60cm Auto-Clean', sales:156, revenue:2495844, views:1240, convRate:'12.6%' },
  { name:'Luminous 3kW Solar System', sales:89, revenue:8009111, views:920, convRate:'9.7%' },
  { name:'Smart Home Kit', sales:145, revenue:1159855, views:780, convRate:'18.6%' },
  { name:'LED Panel 24W (4-Pack)', sales:389, revenue:1360611, views:2100, convRate:'18.5%' },
]

const CATEGORY_DATA = [
  { name:'Water Purifiers', revenue:5200000, orders:320, pct:34 },
  { name:'Kitchen Chimneys', revenue:3800000, orders:245, pct:25 },
  { name:'Solar Equipment', revenue:4200000, orders:89, pct:27 },
  { name:'Smart Gadgets', revenue:1100000, orders:180, pct:7 },
  { name:'LED Lighting', revenue:1050000, orders:420, pct:7 },
]

const ACQUISITION = [
  { channel:'Organic Search', sessions:4200, orders:312, revenue:3500000, pct:42 },
  { channel:'Direct', sessions:2800, orders:198, revenue:2200000, pct:28 },
  { channel:'Social Media', sessions:1400, orders:84, revenue:950000, pct:14 },
  { channel:'Paid Ads', sessions:980, orders:72, revenue:810000, pct:10 },
  { channel:'Referral', sessions:600, orders:41, revenue:490000, pct:6 },
]

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('30')
  const maxRevenue = Math.max(...REVENUE_DATA.map(d => d.revenue))

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Business performance overview" actions={
        <AdminSelect value={period} onChange={setPeriod} options={[{value:'7',label:'Last 7 days'},{value:'30',label:'Last 30 days'},{value:'90',label:'Last 90 days'},{value:'365',label:'Last 12 months'}]} />
      } />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { title:'Total Revenue', value:'Rs 15,24,500', trendValue:'+18.4%', trend:'up' as const, icon:DollarSign, sparkData:[120,145,132,168,154,187,201] },
          { title:'Total Orders', value:'1,247', trendValue:'+12.1%', trend:'up' as const, icon:ShoppingCart, sparkData:[45,52,48,61,57,68,74] },
          { title:'Unique Visitors', value:'18,432', trendValue:'+9.3%', trend:'up' as const, icon:Users, sparkData:[2100,2450,2300,2800,2650,3100,3200] },
          { title:'Conversion Rate', value:'6.76%', trendValue:'-0.4%', trend:'down' as const, icon:TrendingUp, sparkData:[7.1,6.8,7.0,6.9,6.7,6.5,6.8] },
        ].map(s => <StatCard key={s.title} {...s} sparkData={s.sparkData} />)}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <SectionCard title="Revenue Over Time" subtitle="Monthly revenue trend">
          <div className="flex items-end gap-2 h-40 mt-2">
            {REVENUE_DATA.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <div className="w-full rounded-t-md bg-[var(--primary)] group-hover:bg-[var(--accent)] transition-colors relative cursor-default"
                  style={{ height: Math.max(4, (d.revenue/maxRevenue)*100) + '%' }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[0.6rem] font-bold text-[var(--fg)] opacity-0 group-hover:opacity-100 whitespace-nowrap bg-[var(--surface)] px-1.5 py-0.5 rounded shadow border border-[var(--border)]">
                    Rs {(d.revenue/1000).toFixed(0)}K
                  </div>
                </div>
                <span className="text-[0.6rem] text-[var(--fg-muted)]">{d.month}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Revenue by Category">
          <div className="space-y-3 mt-1">
            {CATEGORY_DATA.map(cat => (
              <div key={cat.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-[var(--fg)]">{cat.name}</span>
                  <span className="text-[var(--fg-muted)]">Rs {(cat.revenue/100000).toFixed(1)}L</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--border)] overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" style={{ width: cat.pct + '%' }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <SectionCard title="Top Products by Revenue">
          <div className="space-y-3 mt-1">
            {TOP_PRODUCTS.map((p, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-[var(--border)] last:border-0">
                <span className="w-5 h-5 rounded-full bg-[var(--surface-container-low)] flex items-center justify-center text-[0.6rem] font-bold text-[var(--fg-muted)] shrink-0">{i+1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[var(--fg)] truncate">{p.name}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{p.sales} sold · {p.convRate} CVR</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-[var(--fg)]">Rs {(p.revenue/100000).toFixed(1)}L</div>
                  <div className="text-xs text-[var(--fg-muted)]">{p.views} views</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Traffic Acquisition">
          <div className="space-y-3 mt-1">
            {ACQUISITION.map(a => (
              <div key={a.channel}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-[var(--fg)]">{a.channel}</span>
                  <span className="text-[var(--fg-muted)]">{a.orders} orders · {a.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--border)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: a.pct + '%' }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}