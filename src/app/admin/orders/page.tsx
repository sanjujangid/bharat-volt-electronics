'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, Package, Download, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PageHeader, SearchBar, StatusBadge, Pagination, AdminSelect } from '../_components/ui'

const MOCK_ORDERS = [
  { id: 1, orderNumber: 'BV-2025-00041', customer: 'Rahul Kumar', email: 'rahul@ex.com', total: 18999, items: 1, status: 'PENDING', payment: 'PENDING', method: 'UPI', date: '2025-04-09 09:32', city: 'Jaipur' },
  { id: 2, orderNumber: 'BV-2025-00040', customer: 'Priya Mehta', email: 'priya@ex.com', total: 15999, items: 1, status: 'CONFIRMED', payment: 'PAID', method: 'CARD', date: '2025-04-09 08:15', city: 'Mumbai' },
  { id: 3, orderNumber: 'BV-2025-00039', customer: 'Anil Gupta', email: 'anil@ex.com', total: 89999, items: 1, status: 'PROCESSING', payment: 'PAID', method: 'NET_BANKING', date: '2025-04-08 16:48', city: 'Bengaluru' },
  { id: 4, orderNumber: 'BV-2025-00038', customer: 'Sunita Rao', email: 'sunita@ex.com', total: 11498, items: 2, status: 'SHIPPED', payment: 'PAID', method: 'UPI', date: '2025-04-08 11:20', city: 'Hyderabad' },
  { id: 5, orderNumber: 'BV-2025-00037', customer: 'Vikram Singh', email: 'vikram@ex.com', total: 3499, items: 1, status: 'DELIVERED', payment: 'PAID', method: 'COD', date: '2025-04-07 14:05', city: 'Delhi' },
  { id: 6, orderNumber: 'BV-2025-00036', customer: 'Kavitha Nair', email: 'kavitha@ex.com', total: 12999, items: 1, status: 'CANCELLED', payment: 'FAILED', method: 'CARD', date: '2025-04-07 10:30', city: 'Chennai' },
  { id: 7, orderNumber: 'BV-2025-00035', customer: 'Rohan Das', email: 'rohan@ex.com', total: 7999, items: 1, status: 'CONFIRMED', payment: 'PAID', method: 'UPI', date: '2025-04-07 09:00', city: 'Kolkata' },
  { id: 8, orderNumber: 'BV-2025-00034', customer: 'Meera Shah', email: 'meera@ex.com', total: 54999, items: 1, status: 'DELIVERED', payment: 'PAID', method: 'NET_BANKING', date: '2025-04-06 15:22', city: 'Ahmedabad' },
]

type Order = typeof MOCK_ORDERS[0]

const STATUS_FLOW = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED']

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [paymentFilter, setPaymentFilter] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null)
  const [toastMsg, setToastMsg] = useState('')
  const limit = 10

  const toast = (m: string) => { setToastMsg(m); setTimeout(() => setToastMsg(''), 3000) }

  const filtered = orders.filter(o =>
    (!search || o.orderNumber.includes(search) || o.customer.toLowerCase().includes(search.toLowerCase()) || o.email.includes(search)) &&
    (!statusFilter || o.status === statusFilter) &&
    (!paymentFilter || o.payment === paymentFilter)
  )
  const paginated = filtered.slice((page-1)*limit, page*limit)
  const pages = Math.ceil(filtered.length / limit)

  const updateStatus = (id: number, status: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    toast(`Order ${id} → ${status}`)
  }

  const nextStatus = (current: string) => {
    const idx = STATUS_FLOW.indexOf(current)
    return idx < STATUS_FLOW.length - 1 ? STATUS_FLOW[idx + 1] : null
  }

  const statsByStatus = MOCK_ORDERS.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div>
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[var(--primary)] text-white px-4 py-3 rounded-xl shadow-2xl text-sm font-medium animate-fadeIn">
          ✓ {toastMsg}
        </div>
      )}

      <PageHeader title="Orders" subtitle={`${orders.length} total orders`} actions={<button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--surface-container)] text-[var(--fg)] border border-[var(--border)] hover:bg-[var(--surface-container-high)]"><Download className="h-4 w-4" /> Export CSV</button>} />

      {/* Quick status tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto hide-scroll pb-1">
        {['All', 'PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map(s => (
          <button
            key={s}
            onClick={() => { setStatusFilter(s === 'All' ? '' : s); setPage(1) }}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all',
              (s === 'All' && !statusFilter) || statusFilter === s
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-2)]'
            )}
          >
            {s}
            {s !== 'All' && statsByStatus[s] && (
              <span className="bg-white/20 text-white rounded-full px-1.5 py-0.5 text-[0.6rem] font-bold">
                {statsByStatus[s]}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search order ID, customer, email…" />
        </div>
        <AdminSelect
          value={paymentFilter}
          onChange={setPaymentFilter}
          className="w-36"
          options={[
            { value: '', label: 'All Payments' },
            { value: 'PAID', label: 'Paid' },
            { value: 'PENDING', label: 'Pending' },
            { value: 'FAILED', label: 'Failed' },
          ]}
        />
      </div>

      {/* Orders table */}
      <div className="card-base overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--surface-container-low)]">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Order</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Customer</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Payment</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {paginated.map(order => {
              const next = nextStatus(order.status)
              return (
                <>
                  <tr
                    key={order.id}
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    className="bg-[var(--surface)] hover:bg-[var(--surface-container-low)] transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3">
                      <div className="font-mono text-xs font-bold text-[var(--fg)]">{order.orderNumber}</div>
                      <div className="text-xs text-[var(--fg-muted)]">{order.items} item{order.items > 1 ? 's' : ''}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[var(--fg)]">{order.customer}</div>
                      <div className="text-xs text-[var(--fg-muted)]">{order.city}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--fg)]">₹{order.total.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-[var(--fg-muted)]">{order.method}</div>
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                    <td className="px-4 py-3"><StatusBadge status={order.payment} /></td>
                    <td className="px-4 py-3 text-xs text-[var(--fg-muted)]">{order.date}</td>
                    <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center gap-1">
                        <Link href={`/admin/orders/${order.id}`} className="p-1.5 rounded-lg hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors" title="View details">
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        {next && (
                          <button
                            onClick={() => updateStatus(order.id, next)}
                            className="px-2 py-1 text-[0.65rem] font-bold rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-all whitespace-nowrap"
                            title={`Move to ${next}`}
                          >
                            → {next.replace('_', ' ')}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                  {/* Expanded row */}
                  {expandedOrder === order.id && (
                    <tr key={`${order.id}-expanded`} className="bg-[var(--surface-container-low)]">
                      <td colSpan={7} className="px-6 py-4">
                        <div className="grid sm:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider mb-1">Customer</p>
                            <p className="font-medium text-[var(--fg)]">{order.customer}</p>
                            <p className="text-[var(--fg-muted)]">{order.email}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider mb-1">Update Status</p>
                            <div className="flex flex-wrap gap-1.5">
                              {STATUS_FLOW.map(s => (
                                <button
                                  key={s}
                                  onClick={() => updateStatus(order.id, s)}
                                  className={cn(
                                    'px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all',
                                    order.status === s
                                      ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                                      : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]'
                                  )}
                                >
                                  {s.replace('_', ' ')}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider mb-1">Quick Actions</p>
                            <div className="flex gap-2">
                              <Link href={`/admin/orders/${order.id}`} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[var(--primary)] text-white font-semibold">
                                <Eye className="h-3 w-3" /> View Full Order
                              </Link>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              )
            })}
          </tbody>
        </table>
        {paginated.length === 0 && (
          <div className="py-16 text-center text-sm text-[var(--fg-muted)]">
            <Package className="h-10 w-10 mx-auto mb-3 text-[var(--border)]" />
            No orders match your filters.
          </div>
        )}
      </div>
      <Pagination page={page} pages={pages} total={filtered.length} limit={limit} onChange={setPage} />
    </div>
  )
}
