'use client'
import { useState } from 'react'
import { Download, FileText, BarChart3, TrendingUp, Users, Package } from 'lucide-react'
import { PageHeader, Btn, SectionCard, AdminSelect, Toast } from '../_components/ui'

const REPORTS = [
  { id: 'revenue', icon: BarChart3, title: 'Revenue Report', desc: 'Total revenue, AOV, revenue by category and payment method. Includes daily breakdown.', formats: ['CSV', 'PDF'], color: 'bg-blue-50 text-blue-600' },
  { id: 'orders', icon: FileText, title: 'Orders Report', desc: 'All orders with status, items, customer details, shipping info, and payment status.', formats: ['CSV', 'PDF'], color: 'bg-violet-50 text-violet-600' },
  { id: 'products', icon: Package, title: 'Product Performance', desc: 'Sales count, revenue per product, conversion rate, views vs purchases.', formats: ['CSV'], color: 'bg-amber-50 text-amber-600' },
  { id: 'customers', icon: Users, title: 'Customer Report', desc: 'Customer acquisition, repeat purchase rate, lifetime value, geographic distribution.', formats: ['CSV', 'PDF'], color: 'bg-emerald-50 text-emerald-600' },
  { id: 'inventory', icon: Package, title: 'Inventory Report', desc: 'Current stock levels, low stock alerts, out-of-stock items, restock recommendations.', formats: ['CSV'], color: 'bg-red-50 text-red-600' },
  { id: 'coupons', icon: TrendingUp, title: 'Coupon Performance', desc: 'Usage count per coupon, revenue generated, discount amounts given.', formats: ['CSV'], color: 'bg-pink-50 text-pink-600' },
]

export default function ReportsPage() {
  const [period, setPeriod] = useState('30')
  const [toast, setToast] = useState('')
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Reports" subtitle="Generate and download business reports"
        actions={
          <AdminSelect value={period} onChange={setPeriod} options={[
            { value: '7', label: 'Last 7 days' },
            { value: '30', label: 'Last 30 days' },
            { value: '90', label: 'Last 90 days' },
            { value: '365', label: 'This year' },
          ]} />
        }
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Revenue', value: 'Rs 15,24,500', sub: 'Last ' + period + ' days' },
          { label: 'Orders', value: '1,247', sub: 'Last ' + period + ' days' },
          { label: 'New Customers', value: '342', sub: 'Last ' + period + ' days' },
        ].map(s => (
          <div key={s.label} className="card-base p-5 text-center">
            <div className="font-display text-2xl font-bold text-[var(--fg)]">{s.value}</div>
            <div className="text-sm text-[var(--fg-muted)] mt-0.5">{s.label}</div>
            <div className="text-xs text-[var(--fg-muted)]">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPORTS.map(report => (
          <div key={report.id} className="card-base p-5 group hover:shadow-[var(--shadow-md)] transition-all">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${report.color}`}>
              <report.icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h3 className="font-semibold text-[var(--fg)] mb-1">{report.title}</h3>
            <p className="text-xs text-[var(--fg-muted)] leading-relaxed mb-4">{report.desc}</p>
            <div className="flex gap-2">
              {report.formats.map(fmt => (
                <Btn key={fmt} variant="secondary" size="sm" onClick={() => showToast(`Generating ${report.title} ${fmt}...`)}>
                  <Download className="h-3.5 w-3.5" /> {fmt}
                </Btn>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}