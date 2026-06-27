'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Save, Plus, X, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  PageHeader, AdminInput, AdminTextarea, AdminSelect,
  Toggle, Btn, SectionCard, Toast
} from '../../_components/ui'

const CATS = [
  { value: 'chimneys', label: 'Kitchen Chimneys' },
  { value: 'ro', label: 'Water Purifiers' },

  { value: 'gadgets', label: 'Smart Gadgets' },
  { value: 'lighting', label: 'LED Lighting' },
]
const BADGES = [
  { value: '', label: 'No Badge' },
  { value: 'Best Seller', label: 'Best Seller' },
  { value: 'Top Rated', label: 'Top Rated' },
  { value: 'New Arrival', label: 'New Arrival' },
  { value: '30% Subsidy', label: '30% Subsidy' },
  { value: 'Premium', label: 'Premium' },
  { value: 'Limited Stock', label: 'Limited Stock' },
]
function toSlug(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
export default function NewProductPage() {
  const router = useRouter()
  const [tab, setTab] = useState('basic')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [toastType, setToastType] = useState<'success'|'error'>('success')
  const [tagInput, setTagInput] = useState('')
  const [form, setForm] = useState({
    name: '', urlSlug: '', categoryId: '', brand: '', sku: '',
    description: '', longDesc: '', price: '', originalPrice: '',
    costPrice: '', stockQty: '0', warranty: '', badge: '',
    featured: false, inStock: true, isActive: true,
    images: [] as string[], features: [''] as string[], tags: [] as string[],
    specs: [{ key: '', value: '' }] as { key: string; value: string }[],
    metaTitle: '', metaDesc: '', weight: '', deliveryDays: '3-5',
  })
  const set = (key: string, val: any) => setForm(f => ({ ...f, [key]: val }))
  const showToast = (msg: string, type: 'success'|'error' = 'success') => {
    setToast(msg); setToastType(type); setTimeout(() => setToast(''), 3000)
  }
  const handleName = (v: string) => {
    set('name', v); set('urlSlug', toSlug(v))
    if (!form.metaTitle) set('metaTitle', v)
  }
  const handleSave = async () => {
    if (!form.name.trim()) { showToast('Name required', 'error'); return }
    if (!form.price) { showToast('Price required', 'error'); return }
    if (!form.categoryId) { showToast('Category required', 'error'); return }
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    showToast('Product created!')
    setTimeout(() => router.push('/admin/products'), 1200)
  }
  const addFeature = () => set('features', [...form.features, ''])
  const setFeature = (i: number, v: string) => set('features', form.features.map((f, idx) => idx === i ? v : f))
  const removeFeature = (i: number) => set('features', form.features.filter((_, idx) => idx !== i))
  const addSpec = () => set('specs', [...form.specs, { key: '', value: '' }])
  const setSpec = (i: number, field: string, v: string) =>
    set('specs', form.specs.map((s, idx) => idx === i ? { ...s, [field]: v } : s))
  const removeSpec = (i: number) => set('specs', form.specs.filter((_, idx) => idx !== i))
  const addTag = () => {
    const t = tagInput.trim()
    if (t && !form.tags.includes(t)) { set('tags', [...form.tags, t]); setTagInput('') }
  }
  const removeTag = (t: string) => set('tags', form.tags.filter((x: string) => x !== t))
  const discount = form.price && form.originalPrice
    ? Math.round((1 - Number(form.price) / Number(form.originalPrice)) * 100) : 0
  const TABS = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'media', label: 'Images' },
    { id: 'specs', label: 'Specs & Features' },
    { id: 'display', label: 'Display Options' },
    { id: 'seo', label: 'SEO' },
  ]
  return (
    <div className="max-w-5xl mx-auto">
      {toast && <Toast message={toast} type={toastType} onClose={() => setToast('')} />}
      <PageHeader
        title="Add New Product"
        subtitle="Fill in the details to create a new product listing"
        backHref="/admin/products"
        actions={
          <>
            <Btn variant="secondary" onClick={() => router.push('/admin/products')}>Discard</Btn>
            <Btn variant="primary" loading={saving} onClick={handleSave}>
              <Save className="h-4 w-4" /> Save Product
            </Btn>
          </>
        }
      />
      <div className="flex gap-1 border-b border-[var(--border)] mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={cn('px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-all whitespace-nowrap',
              tab === t.id ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]'
            )}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {tab === 'basic' && (
            <>
              <SectionCard title="Product Identity">
                <div className="space-y-4">
                  <AdminInput label="Product Name" required value={form.name} onChange={e => handleName(e.target.value)} placeholder="e.g. KENT Supreme Alkaline RO Water Purifier" />
                  <AdminInput label="URL Slug" value={form.urlSlug} onChange={e => set('urlSlug', e.target.value)} placeholder="auto-generated-from-name" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-[var(--fg)]">Category *</label>
                      <AdminSelect value={form.categoryId} onChange={v => set('categoryId', v)} placeholder="Select category" options={CATS} className="w-full" />
                    </div>
                    <AdminInput label="Brand" value={form.brand} onChange={e => set('brand', e.target.value)} placeholder="e.g. KENT, Faber" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <AdminInput label="SKU" value={form.sku} onChange={e => set('sku', e.target.value)} placeholder="KNT-SUP-ALK-001" />
                    <AdminInput label="Warranty" value={form.warranty} onChange={e => set('warranty', e.target.value)} placeholder="1 Year Comprehensive" />
                  </div>
                </div>
              </SectionCard>
              <SectionCard title="Description">
                <div className="space-y-4">
                  <AdminTextarea label="Short Description" required value={form.description} onChange={e => set('description', e.target.value)} placeholder="Brief description for product cards (1-2 sentences)" rows={2} />
                  <AdminTextarea label="Full Description" value={form.longDesc} onChange={e => set('longDesc', e.target.value)} placeholder="Detailed description for the product page." rows={6} />
                </div>
              </SectionCard>
              <SectionCard title="Pricing">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <AdminInput label="Selling Price (Rs)" required type="number" value={form.price} onChange={e => set('price', e.target.value)} placeholder="18999" />
                  <AdminInput label="Original / MRP (Rs)" type="number" value={form.originalPrice} onChange={e => set('originalPrice', e.target.value)} placeholder="24999" />
                </div>
                {discount > 0 && (
                  <div className="mb-4 px-3 py-2 rounded-xl bg-green-50 border border-green-200 text-sm text-green-700 font-semibold">
                    {discount}% off shown to customers
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <AdminInput label="Cost Price (Rs)" type="number" value={form.costPrice} onChange={e => set('costPrice', e.target.value)} placeholder="11000" />
                  <AdminInput label="Stock Quantity" type="number" value={form.stockQty} onChange={e => set('stockQty', e.target.value)} placeholder="50" />
                </div>
              </SectionCard>
            </>
          )}
          {tab === 'media' && (
            <SectionCard title="Product Images" subtitle="Add image paths. First image is the main thumbnail.">
              <div className="space-y-3">
                {(form.images.length === 0 ? [''] : [...form.images, '']).map((img, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <AdminInput placeholder={`/images/products/product-${i+1}.jpg`} value={img}
                      onChange={e => {
                        const imgs = [...form.images]; imgs[i] = e.target.value
                        set('images', imgs.filter(Boolean))
                      }} className="flex-1" />
                  </div>
                ))}
                <p className="text-xs text-[var(--fg-muted)]">Upload images to /public/images/products/ and enter the path here.</p>
              </div>
            </SectionCard>
          )}
          {tab === 'specs' && (
            <>
              <SectionCard title="Key Features" subtitle="Shown as bullet points on the product page">
                <div className="space-y-2">
                  {form.features.map((feature, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <AdminInput value={feature} onChange={e => setFeature(i, e.target.value)} placeholder={`Feature ${i+1} (e.g. Auto-Clean Technology)`} className="flex-1" />
                      {form.features.length > 1 && (
                        <button onClick={() => removeFeature(i)} className="p-2 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors"><X className="h-4 w-4" /></button>
                      )}
                    </div>
                  ))}
                  <Btn variant="secondary" size="sm" onClick={addFeature}><Plus className="h-4 w-4" /> Add Feature</Btn>
                </div>
              </SectionCard>
              <SectionCard title="Technical Specifications">
                <div className="space-y-2">
                  {form.specs.map((spec, i) => (
                    <div key={i} className="grid grid-cols-2 gap-2 items-center">
                      <AdminInput value={spec.key} onChange={e => setSpec(i, 'key', e.target.value)} placeholder="e.g. Suction Power" />
                      <div className="flex gap-2 items-center">
                        <AdminInput value={spec.value} onChange={e => setSpec(i, 'value', e.target.value)} placeholder="e.g. 1500 m3/hr" className="flex-1" />
                        <button onClick={() => removeSpec(i)} className="p-2 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors"><X className="h-4 w-4" /></button>
                      </div>
                    </div>
                  ))}
                  <Btn variant="secondary" size="sm" onClick={addSpec}><Plus className="h-4 w-4" /> Add Specification</Btn>
                </div>
              </SectionCard>
              <SectionCard title="Search Tags">
                <div className="flex gap-2 mb-3">
                  <AdminInput value={tagInput} onChange={e => setTagInput(e.target.value)} placeholder="Add tag and press Enter" className="flex-1" onKeyDown={e => e.key === 'Enter' && addTag()} />
                  <Btn variant="secondary" size="sm" onClick={addTag}>Add</Btn>
                </div>
                <div className="flex flex-wrap gap-2">
                  {form.tags.map(t => (
                    <span key={t} className="flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--surface-container)] text-[var(--fg)] text-xs font-medium border border-[var(--border)]">
                      {t}<button onClick={() => removeTag(t)} className="hover:text-red-500 ml-1"><X className="h-3 w-3" /></button>
                    </span>
                  ))}
                </div>
              </SectionCard>
            </>
          )}
          {tab === 'display' && (
            <SectionCard title="Display & Visibility Options">
              <div className="space-y-3">
                {[
                  { key: 'isActive', label: 'Published', desc: 'Visible to customers on the storefront' },
                  { key: 'featured', label: 'Featured', desc: 'Show in homepage featured section' },
                  { key: 'inStock', label: 'In Stock', desc: 'Customers can add to cart' },
                ].map(item => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-[var(--surface-container-low)] border border-[var(--border)]">
                    <div>
                      <div className="font-medium text-sm text-[var(--fg)]">{item.label}</div>
                      <div className="text-xs text-[var(--fg-muted)] mt-0.5">{item.desc}</div>
                    </div>
                    <Toggle checked={form[item.key as keyof typeof form] as boolean} onChange={v => set(item.key, v)} />
                  </div>
                ))}
                <div className="pt-2">
                  <label className="block text-sm font-medium text-[var(--fg)] mb-1">Badge</label>
                  <AdminSelect value={form.badge} onChange={v => set('badge', v)} options={BADGES} className="w-full" />
                </div>
              </div>
            </SectionCard>
          )}
          {tab === 'seo' && (
            <SectionCard title="SEO & Meta">
              <div className="space-y-4">
                <AdminInput label="Meta Title" value={form.metaTitle} onChange={e => set('metaTitle', e.target.value)} placeholder="Buy [Product] Online | Bharat Volt" />
                <div className="text-xs text-[var(--fg-muted)]">{form.metaTitle.length}/60 chars</div>
                <AdminTextarea label="Meta Description" value={form.metaDesc} onChange={e => set('metaDesc', e.target.value)} placeholder="Brief search snippet. 150-160 characters." rows={3} />
                <div className="text-xs text-[var(--fg-muted)]">{form.metaDesc.length}/160 chars</div>
                {(form.metaTitle || form.name) && (
                  <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-container-low)]">
                    <div className="text-xs font-semibold text-[var(--fg-muted)] uppercase mb-2">Google Preview</div>
                    <div className="text-blue-600 text-base font-medium">{form.metaTitle || form.name}</div>
                    <div className="text-green-700 text-xs mt-0.5">bharatvolt.com/products/{form.urlSlug}</div>
                    <div className="text-[var(--fg-muted)] text-sm mt-1">{form.metaDesc || form.description}</div>
                  </div>
                )}
              </div>
            </SectionCard>
          )}
        </div>
        <div className="space-y-5">
          <SectionCard title="Quick Status">
            <div className="space-y-3">
              {[
                { key: 'isActive', label: 'Published' },
                { key: 'featured', label: 'Featured' },
                { key: 'inStock', label: 'In Stock' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between">
                  <span className="text-sm text-[var(--fg)]">{item.label}</span>
                  <Toggle checked={form[item.key as keyof typeof form] as boolean} onChange={v => set(item.key, v)} size="sm" />
                </div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="Card Preview">
            <div className="rounded-xl border border-[var(--border)] overflow-hidden">
              <div className="bg-[var(--surface-container-low)] aspect-video flex items-center justify-center text-[var(--fg-muted)] text-xs">
                {form.images[0] ? (
                  <img src={form.images[0]} alt="" className="w-full h-full object-cover" />
                ) : 'No image'}
              </div>
              <div className="p-3 space-y-1">
                {form.badge && <span className="text-[0.6rem] font-bold px-2 py-0.5 rounded-full bg-[var(--primary)] text-white">{form.badge}</span>}
                <div className="text-[0.68rem] text-[var(--accent)] font-bold uppercase">{CATS.find(c => c.value === form.categoryId)?.label || 'Category'}</div>
                <div className="font-semibold text-sm text-[var(--fg)] line-clamp-2">{form.name || 'Product Name'}</div>
                {form.price && <div className="font-bold text-base">Rs {Number(form.price).toLocaleString('en-IN')}</div>}
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
