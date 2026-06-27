'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Plus, Edit, Trash2, Eye, MoreVertical, Package,
  TrendingUp, ArrowUpDown, CheckSquare, Square, Download
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  PageHeader, SearchBar, DataTable, StatusBadge,
  Pagination, AdminSelect
} from '../_components/ui'

const MOCK_PRODUCTS = [
  { id:'1', name:'KENT Supreme Alkaline RO', slug:'kent-supreme-alkaline-ro', category:'Water Purifiers', price:18999, originalPrice:24999, stock:67, sales:567, badge:'Best Seller', isActive:true, featured:true, image:'/images/products/water-purifier.jpg', sku:'KNT-SUP-ALK-001', brand:'KENT' },
  { id:'2', name:'Faber 60cm Auto-Clean Chimney', slug:'faber-60cm-auto-clean', category:'Kitchen Chimneys', price:15999, originalPrice:19999, stock:45, sales:234, badge:'Top Rated', isActive:true, featured:true, image:'/images/products/chimney.jpg', sku:'FAB-60-AC-001', brand:'Faber' },
  { id:'3', name:'Luminous 3kW On-Grid Solar', slug:'luminous-3kw-solar', category:'Solar Equipment', price:89999, originalPrice:119999, stock:20, sales:78, badge:'30% Subsidy', isActive:true, featured:true, image:'/images/products/solar-panel.jpg', sku:'LUM-3KW-SOL-001', brand:'Luminous' },
  { id:'4', name:'ILIV Smart RO+UV+Copper', slug:'iliv-smart-ro-copper', category:'Water Purifiers', price:12999, originalPrice:16999, stock:42, sales:234, badge:'Health Choice', isActive:true, featured:false, image:'/images/products/water-purifier.jpg', sku:'ILV-COP-RO-001', brand:'ILIV' },
  { id:'5', name:'Smart LED Panel 24W (4-Pack)', slug:'smart-led-panel-24w-4pack', category:'LED Lighting', price:3499, originalPrice:4999, stock:145, sales:389, badge:'Save Energy', isActive:true, featured:true, image:'/images/products/led-light.jpg', sku:'LED-PNL-24W-4', brand:'Syska' },
  { id:'6', name:'Crompton QuietPro 90cm', slug:'crompton-quietpro-90cm', category:'Kitchen Chimneys', price:21999, originalPrice:28999, stock:28, sales:89, badge:'New Arrival', isActive:true, featured:false, image:'/images/products/chimney.jpg', sku:'CRO-90-QP-001', brand:'Crompton' },
  { id:'7', name:'Smart Home Automation Kit', slug:'smart-home-automation-kit', category:'Smart Gadgets', price:7999, originalPrice:11999, stock:56, sales:145, badge:'IoT Ready', isActive:true, featured:true, image:'/images/products/smart-gadget.jpg', sku:'SHK-AUT-001', brand:'Bharat Volt' },
  { id:'8', name:'Havells 5kW Monocrystalline', slug:'havells-5kw-solar', category:'Solar Equipment', price:134999, originalPrice:174999, stock:0, sales:23, badge:'Premium', isActive:false, featured:false, image:'/images/products/solar-panel.jpg', sku:'HVL-5KW-SOL-001', brand:'Havells' },
]

type Product = typeof MOCK_PRODUCTS[0]

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [page, setPage] = useState(1)
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table')
  const [deleting, setDeleting] = useState<string | null>(null)
  const [toastMsg, setToastMsg] = useState('')
  const limit = 10

  const toast = (msg: string) => { setToastMsg(msg); setTimeout(() => setToastMsg(''), 3000) }

  const filtered = products.filter(p =>
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())) &&
    (!category || p.category === category) &&
    (!status || (status === 'active' ? p.isActive : status === 'inactive' ? !p.isActive : status === 'out_of_stock' ? p.stock === 0 : status === 'featured' ? p.featured : true))
  )
  const paginated = filtered.slice((page - 1) * limit, page * limit)
  const pages = Math.ceil(filtered.length / limit)

  const toggleSelect = (id: string) => {
    setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  const toggleAll = () => {
    if (selected.size === paginated.length) setSelected(new Set())
    else setSelected(new Set(paginated.map(p => p.id)))
  }

  const bulkAction = async (action: string) => {
    if (!selected.size) return
    const ids = [...selected]
    setProducts(prev => prev.map(p => {
      if (!ids.includes(p.id)) return p
      if (action === 'activate')   return { ...p, isActive: true }
      if (action === 'deactivate') return { ...p, isActive: false }
      if (action === 'feature')    return { ...p, featured: true }
      if (action === 'unfeature')  return { ...p, featured: false }
      return p
    }))
    setSelected(new Set())
    toast(`Bulk ${action}: ${ids.length} product(s) updated`)
  }

  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This action cannot be undone.`)) return
    setDeleting(id)
    await new Promise(r => setTimeout(r, 600))
    setProducts(prev => prev.filter(p => p.id !== id))
    setDeleting(null)
    toast(`"${name}" deleted`)
  }

  const toggleActive = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p))
    toast('Product status updated')
  }

  const toggleFeatured = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, featured: !p.featured } : p))
    toast('Featured status updated')
  }

  const categories = [...new Set(MOCK_PRODUCTS.map(p => p.category))]

  return (
    <div>
      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[var(--primary)] text-white px-4 py-3 rounded-xl shadow-2xl text-sm font-medium animate-fadeIn">
          ✓ {toastMsg}
        </div>
      )}

      <PageHeader
        title="Products"
        subtitle={`${products.filter(p => p.isActive).length} active · ${products.filter(p => p.stock === 0).length} out of stock`}
        actions={<Link href="/admin/products/new" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--primary)] text-white hover:bg-[#0d1c32]"><Plus className="h-4 w-4" /> Add Product</Link>}
      />

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search name, SKU, brand…" />
        </div>
        <AdminSelect
          value={category}
          onChange={setCategory}
          className="w-44"
          options={[
            { value: '', label: 'All Categories' },
            ...categories.map(c => ({ value: c, label: c }))
          ]}
        />
        <AdminSelect value={status} onChange={setStatus} className="w-40" options={[{value: '', label: 'All Status'}, {value: 'active', label: 'Active'}, {value: 'inactive', label: 'Inactive'}, {value: 'out_of_stock', label: 'Out of Stock'}, {value: 'featured', label: 'Featured'}]} />
        <div className="flex border border-[var(--border)] rounded-xl overflow-hidden">
          {(['table', 'grid'] as const).map(m => (
            <button key={m} onClick={() => setViewMode(m)} className={cn('px-3 py-2 text-xs font-medium transition-colors', viewMode === m ? 'bg-[var(--primary)] text-white' : 'text-[var(--fg-muted)] hover:bg-[var(--surface-container-low)]')}>
              {m === 'table' ? '≡ Table' : '⊞ Grid'}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[var(--border)] text-xs text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all">
          <Download className="h-3.5 w-3.5" /> Export CSV
        </button>
      </div>

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 mb-4 p-3 bg-[var(--primary)]/5 border border-[var(--primary)]/20 rounded-xl animate-fadeIn">
          <span className="text-sm font-semibold text-[var(--primary)]">{selected.size} selected</span>
          <div className="flex gap-2 flex-wrap">
            {[
              { label: 'Activate', action: 'activate', color: 'bg-green-600' },
              { label: 'Deactivate', action: 'deactivate', color: 'bg-gray-500' },
              { label: 'Feature', action: 'feature', color: 'bg-[var(--accent)]' },
              { label: 'Unfeature', action: 'unfeature', color: 'bg-[var(--fg-muted)]' },
            ].map(a => (
              <button key={a.action} onClick={() => bulkAction(a.action)} className={cn('px-3 py-1 rounded-lg text-white text-xs font-semibold', a.color)}>
                {a.label}
              </button>
            ))}
            <button onClick={() => setSelected(new Set())} className="px-3 py-1 rounded-lg border border-[var(--border)] text-xs text-[var(--fg-muted)] hover:bg-[var(--surface-container-low)]">
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Table view */}
      {viewMode === 'table' ? (
        <div className="card-base overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-[var(--border)] bg-[var(--surface-container-low)]">
                <tr>
                  <th className="px-4 py-3 w-10">
                    <button onClick={toggleAll}>
                      {selected.size === paginated.length && paginated.length > 0
                        ? <CheckSquare className="h-4 w-4 text-[var(--accent)]" />
                        : <Square className="h-4 w-4 text-[var(--fg-muted)]" />}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Product</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Stock</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Sales</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {paginated.map(product => (
                  <tr key={product.id} className={cn('bg-[var(--surface)] hover:bg-[var(--surface-container-low)] transition-colors', !product.isActive && 'opacity-55')}>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleSelect(product.id)}>
                        {selected.has(product.id)
                          ? <CheckSquare className="h-4 w-4 text-[var(--accent)]" />
                          : <Square className="h-4 w-4 text-[var(--fg-muted)]" />}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[var(--surface-container-low)] shrink-0">
                          <Image src={product.image} alt={product.name} fill className="object-cover" sizes="40px" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-[var(--fg)] truncate max-w-[220px]">{product.name}</div>
                          <div className="text-xs text-[var(--fg-muted)] font-mono">{product.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[var(--fg-muted)] text-xs">{product.category}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--fg)]">₹{product.price.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-[var(--fg-muted)] line-through">₹{product.originalPrice.toLocaleString('en-IN')}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('font-semibold text-sm', product.stock === 0 ? 'text-red-500' : product.stock <= 5 ? 'text-amber-500' : 'text-green-600')}>
                        {product.stock === 0 ? 'Out of Stock' : product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-[var(--fg)]">{product.sales}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        <StatusBadge status={product.isActive ? 'ACTIVE' : 'INACTIVE'} />
                        {product.featured && <span className="text-[0.6rem] font-bold text-[var(--accent)] uppercase tracking-wider">★ Featured</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Link href={`/products/${product.slug}`} target="_blank" className="p-1.5 rounded-lg hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors" title="View on store">
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        <Link href={`/admin/products/${product.id}`} className="p-1.5 rounded-lg hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] hover:text-blue-600 transition-colors" title="Edit">
                          <Edit className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          onClick={() => deleteProduct(product.id, product.name)}
                          disabled={deleting === product.id}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        {/* Quick toggles */}
                        <button onClick={() => toggleActive(product.id)} className="px-2 py-0.5 rounded text-[0.6rem] font-bold border transition-all hover:border-[var(--accent)]" title="Toggle active">
                          {product.isActive ? 'Active' : 'Inactive'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {paginated.length === 0 && (
            <div className="py-16 text-center text-[var(--fg-muted)] text-sm">
              <Package className="h-10 w-10 mx-auto mb-3 text-[var(--border)]" />
              No products found matching your filters.
            </div>
          )}
        </div>
      ) : (
        /* Grid view */
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {paginated.map(product => (
            <div key={product.id} className={cn('card-base overflow-hidden group', !product.isActive && 'opacity-60')}>
              <div className="relative aspect-[4/3] bg-[var(--surface-container-low)] overflow-hidden">
                <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="280px" />
                <div className="absolute top-2 right-2 flex flex-col gap-1">
                  <Link href={`/admin/products/${product.id}`} className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center hover:bg-[var(--accent)] hover:text-white transition-all opacity-0 group-hover:opacity-100">
                    <Edit className="h-3.5 w-3.5" />
                  </Link>
                  <button onClick={() => deleteProduct(product.id, product.name)} className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                {product.featured && <div className="absolute top-2 left-2 text-[0.6rem] bg-[var(--accent)] text-[var(--primary)] font-bold px-2 py-0.5 rounded-full">★ Featured</div>}
                {product.stock === 0 && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><span className="text-white text-xs font-bold">OUT OF STOCK</span></div>}
              </div>
              <div className="p-3">
                <div className="text-xs text-[var(--accent)] font-bold uppercase tracking-wider mb-1">{product.category}</div>
                <div className="font-semibold text-sm text-[var(--fg)] line-clamp-2 mb-2">{product.name}</div>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-[var(--fg)]">₹{product.price.toLocaleString('en-IN')}</span>
                  <StatusBadge status={product.isActive ? 'ACTIVE' : 'INACTIVE'} />
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-[var(--fg-muted)]">
                  <span>Stock: {product.stock}</span>
                  <span>Sales: {product.sales}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination page={page} pages={pages} total={filtered.length} limit={limit} onChange={setPage} />
    </div>
  )
}
