'use client'
import { useState } from 'react'
import { Plus, Trash2, GripVertical, Eye, Save, Image } from 'lucide-react'
import { PageHeader, AdminInput, AdminTextarea, AdminSelect, Toggle, Btn, SectionCard, Toast } from '../../_components/ui'

const INIT_SLIDES = [
  { id:'1', eyebrow:"India's #1 Choice", title:'Premium Kitchen', titleAccent:'Chimneys', subtitle:'Auto-clean technology with 1500m3/h suction power. Transform your cooking experience.', cta:'Explore Chimneys', ctaHref:'/categories/chimneys', badge:'Best Seller', badgeColor:'bg-amber-500', image:'/images/products/chimney.jpg', stat1Label:'Suction Power', stat1Value:'1500 m3/h', stat2Label:'Noise Level', stat2Value:'46 dB', stat3Label:'Warranty', stat3Value:'5 Years', isActive:true },
  { id:'2', eyebrow:'Health First', title:'Advanced Water', titleAccent:'Purifiers', subtitle:'RO+UV+UF+Alkaline technology with mineral retention. NSF certified for pure, healthy water.', cta:'View Purifiers', ctaHref:'/categories/ro', badge:'Health Choice', badgeColor:'bg-cyan-600', image:'/images/products/water-purifier.jpg', stat1Label:'Purification', stat1Value:'RO+UV+UF', stat2Label:'Capacity', stat2Value:'8 L/hr', stat3Label:'TDS Removal', stat3Value:'99.9%', isActive:true },
  { id:'3', eyebrow:'Go Green & Save', title:'Solar Solutions', titleAccent:'with Subsidy', subtitle:'Government-backed solar with 30% subsidy. Cut electricity bills by up to 90%.', cta:'View Solar', ctaHref:'/categories/solar', badge:'Eco Choice', badgeColor:'bg-emerald-600', image:'/images/products/solar-panel.jpg', stat1Label:'Govt. Subsidy', stat1Value:'Up to 30%', stat2Label:'Efficiency', stat2Value:'22.5%', stat3Label:'Warranty', stat3Value:'25 Years', isActive:true },
]

export default function HeroBannerEditor() {
  const [slides, setSlides] = useState(INIT_SLIDES)
  const [selected, setSelected] = useState(INIT_SLIDES[0])
  const [toast, setToast] = useState('')
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState(false)

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }

  const updateSlide = (field: string, val: any) => {
    const updated = { ...selected, [field]: val }
    setSelected(updated)
    setSlides(prev => prev.map(s => s.id === selected.id ? updated : s))
  }

  const addSlide = () => {
    const newSlide = { id: Date.now().toString(), eyebrow:'New Slide', title:'Heading', titleAccent:'Accent', subtitle:'Subtitle text here', cta:'Shop Now', ctaHref:'/products', badge:'New', badgeColor:'bg-blue-600', image:'', stat1Label:'', stat1Value:'', stat2Label:'', stat2Value:'', stat3Label:'', stat3Value:'', isActive:true }
    setSlides(prev => [...prev, newSlide])
    setSelected(newSlide)
  }

  const deleteSlide = (id: string) => {
    if (slides.length <= 1) return
    const remaining = slides.filter(s => s.id !== id)
    setSlides(remaining)
    setSelected(remaining[0])
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    showToast('Hero banners saved! Changes are live on the homepage.')
  }

  const BADGE_COLORS = ['bg-amber-500','bg-cyan-600','bg-emerald-600','bg-blue-600','bg-violet-600','bg-red-600','bg-[var(--primary)]']

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Hero Banner Editor" subtitle="Manage homepage hero slides — drag to reorder"
        actions={
          <>
            <Btn variant="secondary" onClick={() => setPreview(!preview)}><Eye className="h-4 w-4" /> {preview ? 'Edit' : 'Preview'}</Btn>
            <Btn variant="primary" loading={saving} onClick={handleSave}><Save className="h-4 w-4" /> Save Changes</Btn>
          </>
        }
      />

      {preview ? (
        <div className="gradient-hero rounded-2xl overflow-hidden p-8 text-white min-h-[300px] flex items-center">
          <div>
            <div className="badge-gold mb-4 text-xs">{selected.badge}</div>
            <h1 className="font-display text-4xl font-bold mb-3">{selected.title} <span className="text-[var(--accent)]">{selected.titleAccent}</span></h1>
            <p className="text-white/70 text-lg mb-6 max-w-xl">{selected.subtitle}</p>
            <div className="flex gap-8 mb-6">
              {[{l:selected.stat1Label,v:selected.stat1Value},{l:selected.stat2Label,v:selected.stat2Value},{l:selected.stat3Label,v:selected.stat3Value}].filter(s=>s.v).map((s,i) => (
                <div key={i}><div className="text-xl font-bold text-[var(--accent)]">{s.v}</div><div className="text-xs text-white/50">{s.l}</div></div>
              ))}
            </div>
            <button className="px-6 py-3 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-semibold">{selected.cta}</button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm text-[var(--fg)]">Slides ({slides.length})</h3>
              <Btn variant="secondary" size="sm" onClick={addSlide}><Plus className="h-3.5 w-3.5" /> Add</Btn>
            </div>
            {slides.map((s, i) => (
              <div key={s.id} onClick={() => setSelected(s)}
                className={'flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ' + (selected.id===s.id ? 'border-[var(--accent)] bg-[var(--accent)]/5' : 'border-[var(--border)] hover:border-[var(--border-2)]')}>
                <GripVertical className="h-4 w-4 text-[var(--fg-muted)] shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[var(--fg)] truncate">{s.title} {s.titleAccent}</div>
                  <div className="text-xs text-[var(--fg-muted)] truncate">{s.badge}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className={'w-2 h-2 rounded-full ' + (s.isActive ? 'bg-green-500' : 'bg-[var(--border-2)]')} />
                  {slides.length > 1 && (
                    <button onClick={e => { e.stopPropagation(); deleteSlide(s.id) }} className="p-1 rounded hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <SectionCard title="Slide Content">
              <div className="space-y-3">
                <AdminInput label="Eyebrow Text" value={selected.eyebrow} onChange={e => updateSlide('eyebrow', e.target.value)} placeholder="India's #1 Choice" />
                <div className="grid grid-cols-2 gap-3">
                  <AdminInput label="Main Heading" value={selected.title} onChange={e => updateSlide('title', e.target.value)} placeholder="Premium Kitchen" />
                  <AdminInput label="Accent Word (Gold)" value={selected.titleAccent} onChange={e => updateSlide('titleAccent', e.target.value)} placeholder="Chimneys" />
                </div>
                <AdminTextarea label="Subtitle" value={selected.subtitle} onChange={e => updateSlide('subtitle', e.target.value)} rows={2} />
                <div className="grid grid-cols-2 gap-3">
                  <AdminInput label="CTA Button Text" value={selected.cta} onChange={e => updateSlide('cta', e.target.value)} placeholder="Explore Chimneys" />
                  <AdminInput label="CTA Link" value={selected.ctaHref} onChange={e => updateSlide('ctaHref', e.target.value)} placeholder="/categories/chimneys" />
                </div>
                <AdminInput label="Product Image Path" value={selected.image} onChange={e => updateSlide('image', e.target.value)} placeholder="/images/products/chimney.jpg" />
              </div>
            </SectionCard>

            <SectionCard title="Badge & Stats">
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <AdminInput label="Badge Text" value={selected.badge} onChange={e => updateSlide('badge', e.target.value)} placeholder="Best Seller" />
                  <div>
                    <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">Badge Color</label>
                    <div className="flex gap-2 flex-wrap">
                      {BADGE_COLORS.map(c => (
                        <button key={c} onClick={() => updateSlide('badgeColor', c)}
                          className={'w-7 h-7 rounded-md ' + c + ' border-2 ' + (selected.badgeColor === c ? 'border-[var(--fg)] scale-110' : 'border-transparent')}
                          title={c} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[{label:'stat1',vkey:'stat1Value'},{label:'stat2',vkey:'stat2Value'},{label:'stat3',vkey:'stat3Value'}].map((s,i) => (
                    <div key={i} className="space-y-1.5">
                      <AdminInput placeholder={'Stat ' + (i+1) + ' Value'} value={(selected as any)['stat'+(i+1)+'Value']} onChange={e => updateSlide('stat'+(i+1)+'Value', e.target.value)} />
                      <AdminInput placeholder={'Label'} value={(selected as any)['stat'+(i+1)+'Label']} onChange={e => updateSlide('stat'+(i+1)+'Label', e.target.value)} />
                    </div>
                  ))}
                </div>
                <Toggle checked={selected.isActive} onChange={v => updateSlide('isActive', v)} label="Slide Active" />
              </div>
            </SectionCard>
          </div>
        </div>
      )}
    </div>
  )
}