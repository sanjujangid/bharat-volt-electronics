'use client'
import { useState } from 'react'
import { Eye, UserX, UserCheck, Mail } from 'lucide-react'
import { PageHeader, SearchBar, StatusBadge, AdminSelect, Pagination, DataTable, Btn, Toast } from '../_components/ui'

const CUSTOMERS = [
  { id:'1', name:'Rahul Kumar', email:'rahul@example.com', phone:'9876543210', role:'CUSTOMER', orders:2, spent:29997, isActive:true, joined:'Mar 2025', city:'Jaipur' },
  { id:'2', name:'Priya Mehta', email:'priya@example.com', phone:'9876543211', role:'CUSTOMER', orders:1, spent:15999, isActive:true, joined:'Mar 2025', city:'Mumbai' },
  { id:'3', name:'Anil Gupta', email:'anil@example.com', phone:'9876543212', role:'CUSTOMER', orders:1, spent:89999, isActive:true, joined:'Apr 2025', city:'Bengaluru' },
  { id:'4', name:'Sunita Rao', email:'sunita@example.com', phone:'9876543213', role:'CUSTOMER', orders:3, spent:34496, isActive:true, joined:'Feb 2025', city:'Hyderabad' },
  { id:'5', name:'Vikram Singh', email:'vikram@example.com', phone:'9876543214', role:'CUSTOMER', orders:1, spent:3499, isActive:false, joined:'Jan 2025', city:'Delhi' },
  { id:'6', name:'Kavitha Nair', email:'kavitha@example.com', phone:'9876543215', role:'CUSTOMER', orders:2, spent:17498, isActive:true, joined:'Apr 2025', city:'Chennai' },
]

export default function CustomersPage() {
  const [customers, setCustomers] = useState(CUSTOMERS)
  const [search, setSearch] = useState('')
  const [statusF, setStatusF] = useState('')
  const [page, setPage] = useState(1)
  const [toast, setToast] = useState('')
  const LIMIT = 10

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const filtered = customers.filter(c =>
    (!search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search) || c.phone.includes(search)) &&
    (!statusF || (statusF === 'active' ? c.isActive : !c.isActive))
  )
  const paginated = filtered.slice((page-1)*LIMIT, page*LIMIT)
  const pages = Math.ceil(filtered.length / LIMIT)

  const toggleActive = (id: string) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c))
    showToast('Customer status updated')
  }

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Customers" subtitle={customers.length + ' registered customers'} />
      <div className="flex flex-wrap gap-3 mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name, email, phone..." className="flex-1 min-w-[220px]" />
        <AdminSelect value={statusF} onChange={setStatusF} options={[{value:'active',label:'Active'},{value:'inactive',label:'Inactive'}]} placeholder="All Status" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label:'Total Customers', value: customers.length },
          { label:'Active', value: customers.filter(c=>c.isActive).length },
          { label:'Total Orders', value: customers.reduce((s,c)=>s+c.orders,0) },
          { label:'Total Revenue', value: 'Rs ' + customers.reduce((s,c)=>s+c.spent,0).toLocaleString('en-IN') },
        ].map(s => (
          <div key={s.label} className="card-base p-4 text-center">
            <div className="font-display text-2xl font-bold text-[var(--fg)]">{s.value}</div>
            <div className="text-xs text-[var(--fg-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <DataTable
        columns={[
          { key:'name', label:'Customer' },
          { key:'contact', label:'Contact' },
          { key:'orders', label:'Orders', className:'text-center' },
          { key:'spent', label:'Total Spent', className:'text-right' },
          { key:'status', label:'Status', className:'text-center' },
          { key:'actions', label:'', className:'text-right' },
        ]}
        rows={paginated.map(c => ({
          name: (
            <div>
              <div className="font-semibold text-sm text-[var(--fg)]">{c.name}</div>
              <div className="text-xs text-[var(--fg-muted)]">{c.city} · {c.joined}</div>
            </div>
          ),
          contact: (
            <div>
              <div className="text-xs text-[var(--fg)]">{c.email}</div>
              <div className="text-xs text-[var(--fg-muted)]">{c.phone}</div>
            </div>
          ),
          orders: <span className="text-sm font-semibold text-center block">{c.orders}</span>,
          spent: <span className="text-sm font-semibold text-right block">Rs {c.spent.toLocaleString('en-IN')}</span>,
          status: <div className="flex justify-center"><StatusBadge status={c.isActive ? 'ACTIVE' : 'INACTIVE'} /></div>,
          actions: (
            <div className="flex gap-1 justify-end">
              <button onClick={() => toggleActive(c.id)} className="p-1.5 rounded-lg hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors" title={c.isActive ? 'Deactivate' : 'Activate'}>
                {c.isActive ? <UserX className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
              </button>
              <button className="p-1.5 rounded-lg hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors" title="Send email">
                <Mail className="h-3.5 w-3.5" />
              </button>
            </div>
          ),
        }))}
      />
      <Pagination page={page} pages={pages} total={filtered.length} limit={LIMIT} onChange={setPage} />
    </div>
  )
}