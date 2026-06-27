'use client'
import { useState, useRef } from 'react'
import { Upload, Download, FileText, AlertCircle, CheckCircle, X, RefreshCw } from 'lucide-react'
import { PageHeader, Btn, SectionCard, Toast, AdminSelect } from '../_components/ui'
import { cn } from '@/lib/utils'

const SAMPLE_PRODUCTS = [
  ['name','slug','category','brand','sku','price','originalPrice','stockQty','badge','inStock','featured','description'],
  ['KENT Supreme RO','kent-supreme-ro','ro','KENT','KNT-001','18999','24999','67','Best Seller','true','true','RO+UV+UF+Alkaline purification'],
  ['Faber 60cm Chimney','faber-60cm','chimneys','Faber','FAB-001','15999','19999','45','Top Rated','true','true','1500m3/h suction auto-clean'],
]

function downloadCSV(rows: string[][], filename: string) {
  const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}

type ImportStatus = 'idle' | 'uploading' | 'processing' | 'done' | 'error'

export default function ImportExportPage() {
  const [importStatus, setImportStatus] = useState<ImportStatus>('idle')
  const [importResults, setImportResults] = useState<{ success: number; errors: string[] } | null>(null)
  const [exportType, setExportType] = useState('products')
  const [toast, setToast] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handleFile = async (file: File) => {
    if (!file.name.endsWith('.csv')) { showToast('Please upload a CSV file'); return }
    setImportStatus('uploading')
    await new Promise(r => setTimeout(r, 600))
    setImportStatus('processing')
    await new Promise(r => setTimeout(r, 1400))
    // Simulate parsing
    const text = await file.text()
    const rows = text.split('\n').filter(Boolean)
    const dataRows = rows.length - 1
    const errors: string[] = []
    if (dataRows > 0 && rows[0].includes('price') && !rows[1]?.includes(',')) {
      errors.push('Row 2: Missing required fields')
    }
    setImportResults({ success: Math.max(0, dataRows - errors.length), errors })
    setImportStatus('done')
    showToast(`Import complete: ${dataRows - errors.length} products imported`)
  }

  const handleExport = () => {
    if (exportType === 'products') {
      downloadCSV(SAMPLE_PRODUCTS, 'bharat-volt-products.csv')
      showToast('Products exported as CSV')
    } else if (exportType === 'orders') {
      downloadCSV([
        ['orderNumber','customer','email','total','status','date'],
        ['BV-2025-00001','Rahul Kumar','rahul@ex.com','18999','DELIVERED','2025-03-05'],
      ], 'bharat-volt-orders.csv')
      showToast('Orders exported as CSV')
    } else {
      downloadCSV([
        ['name','email','phone','orders','totalSpent'],
        ['Rahul Kumar','rahul@ex.com','9876543210','2','29997'],
      ], 'bharat-volt-customers.csv')
      showToast('Customers exported as CSV')
    }
  }

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Import & Export" subtitle="Bulk manage products, orders, and customers via CSV" />

      <div className="grid lg:grid-cols-2 gap-6">
        {/* IMPORT */}
        <div className="space-y-4">
          <SectionCard title="Import Products via CSV" subtitle="Upload a CSV file to create or update products in bulk">
            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f) }}
              onClick={() => fileRef.current?.click()}
              className={cn(
                'border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all',
                dragOver ? 'border-[var(--accent)] bg-[var(--accent)]/5' : 'border-[var(--border)] hover:border-[var(--border-2)]'
              )}
            >
              <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }} />
              <div className="w-12 h-12 rounded-2xl bg-[var(--surface-container-low)] flex items-center justify-center mx-auto mb-3">
                <Upload className="h-6 w-6 text-[var(--fg-muted)]" />
              </div>
              <div className="font-semibold text-sm text-[var(--fg)] mb-1">Drop CSV file here or click to browse</div>
              <div className="text-xs text-[var(--fg-muted)]">Supports .csv files up to 10MB · Max 1000 rows per upload</div>
            </div>

            {/* Status */}
            {importStatus === 'uploading' && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-200">
                <RefreshCw className="h-5 w-5 text-blue-600 animate-spin" />
                <span className="text-sm font-medium text-blue-700">Uploading file...</span>
              </div>
            )}
            {importStatus === 'processing' && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-violet-50 border border-violet-200">
                <RefreshCw className="h-5 w-5 text-violet-600 animate-spin" />
                <span className="text-sm font-medium text-violet-700">Processing rows and validating data...</span>
              </div>
            )}
            {importStatus === 'done' && importResults && (
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200">
                  <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                  <span className="text-sm font-medium text-green-700">{importResults.success} products imported successfully</span>
                </div>
                {importResults.errors.map((err, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-red-50 border border-red-200">
                    <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                    <span className="text-xs text-red-700">{err}</span>
                  </div>
                ))}
                <Btn variant="secondary" size="sm" onClick={() => { setImportStatus('idle'); setImportResults(null) }}>
                  <X className="h-3.5 w-3.5" /> Clear
                </Btn>
              </div>
            )}

            {/* Download template */}
            <div className="pt-2 border-t border-[var(--border)]">
              <div className="text-xs text-[var(--fg-muted)] mb-2">Download template CSV to see required format:</div>
              <Btn variant="secondary" size="sm" onClick={() => { downloadCSV(SAMPLE_PRODUCTS, 'product-template.csv'); showToast('Template downloaded') }}>
                <Download className="h-3.5 w-3.5" /> Download Product Template
              </Btn>
            </div>
          </SectionCard>

          <SectionCard title="CSV Column Reference">
            <div className="space-y-1">
              {[
                { col: 'name', req: true, desc: 'Full product name' },
                { col: 'slug', req: false, desc: 'URL slug (auto-generated if empty)' },
                { col: 'category', req: true, desc: 'chimneys | ro | solar | gadgets | lighting' },
                { col: 'brand', req: false, desc: 'Brand name' },
                { col: 'sku', req: false, desc: 'Stock keeping unit code' },
                { col: 'price', req: true, desc: 'Selling price in INR (no Rs symbol)' },
                { col: 'originalPrice', req: false, desc: 'MRP / original price' },
                { col: 'stockQty', req: false, desc: 'Inventory count (default: 0)' },
                { col: 'inStock', req: false, desc: 'true | false (default: true)' },
                { col: 'featured', req: false, desc: 'true | false (default: false)' },
                { col: 'description', req: true, desc: 'Short product description' },
              ].map(c => (
                <div key={c.col} className="flex gap-2 text-xs py-1.5 border-b border-[var(--border)] last:border-0">
                  <code className="font-mono text-[var(--accent)] shrink-0 w-28">{c.col}</code>
                  {c.req && <span className="text-red-500 shrink-0">*</span>}
                  <span className="text-[var(--fg-muted)]">{c.desc}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* EXPORT */}
        <div className="space-y-4">
          <SectionCard title="Export Data" subtitle="Download your store data as CSV for analysis or backup">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-[var(--fg)]">What to export</label>
                <AdminSelect value={exportType} onChange={setExportType} className="w-full"
                  options={[
                    { value: 'products', label: 'Products (all fields)' },
                    { value: 'orders', label: 'Orders (with line items)' },
                    { value: 'customers', label: 'Customers (with stats)' },
                  ]}
                />
              </div>

              {[
                { id: 'products', icon: '📦', title: 'Products Export', desc: '15 products · All fields including specs, images, SEO', count: 15 },
                { id: 'orders', icon: '🛒', title: 'Orders Export', desc: '8 orders · With customer and line item details', count: 8 },
                { id: 'customers', icon: '👥', title: 'Customers Export', desc: '6 customers · With order history and spend', count: 6 },
              ].find(e => e.id === exportType) && (
                <div className="p-4 rounded-xl bg-[var(--surface-container-low)] border border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{[{ id: 'products', icon: '📦' }, { id: 'orders', icon: '🛒' }, { id: 'customers', icon: '👥' }].find(e => e.id === exportType)?.icon}</span>
                    <div>
                      <div className="font-semibold text-sm text-[var(--fg)]">Ready to export</div>
                      <div className="text-xs text-[var(--fg-muted)]">CSV file will download immediately</div>
                    </div>
                  </div>
                </div>
              )}

              <Btn variant="primary" onClick={handleExport} className="w-full justify-center">
                <Download className="h-4 w-4" /> Export {exportType.charAt(0).toUpperCase() + exportType.slice(1)} CSV
              </Btn>
            </div>
          </SectionCard>

          <SectionCard title="Scheduled Exports" subtitle="Auto-export data to your email on a schedule">
            <div className="space-y-3">
              {[
                { label: 'Daily Order Report', freq: 'Every morning at 9AM', active: true },
                { label: 'Weekly Revenue Summary', freq: 'Every Monday 8AM', active: true },
                { label: 'Monthly Customer Report', freq: '1st of every month', active: false },
                { label: 'Low Stock Alert CSV', freq: 'When any item < 5 units', active: true },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0">
                  <div>
                    <div className="text-sm font-medium text-[var(--fg)]">{s.label}</div>
                    <div className="text-xs text-[var(--fg-muted)]">{s.freq}</div>
                  </div>
                  <div className={cn('text-xs font-semibold px-2 py-0.5 rounded-full', s.active ? 'bg-green-50 text-green-700' : 'bg-[var(--surface-container-low)] text-[var(--fg-muted)]')}>
                    {s.active ? 'Active' : 'Paused'}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Backup History">
            <div className="space-y-2">
              {[
                { date: 'Apr 9, 2025 — 09:00 AM', type: 'Full Backup', size: '2.4 MB' },
                { date: 'Apr 8, 2025 — 09:00 AM', type: 'Full Backup', size: '2.3 MB' },
                { date: 'Apr 7, 2025 — 09:00 AM', type: 'Orders Only', size: '0.8 MB' },
              ].map((b, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0">
                  <div>
                    <div className="text-xs font-semibold text-[var(--fg)]">{b.type}</div>
                    <div className="text-xs text-[var(--fg-muted)]">{b.date}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[var(--fg-muted)]">{b.size}</span>
                    <button onClick={() => showToast('Downloading backup...')} className="text-xs text-[var(--accent)] hover:underline font-medium">Download</button>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}