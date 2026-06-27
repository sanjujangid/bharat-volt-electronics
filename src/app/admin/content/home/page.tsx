'use client'
import { useState } from 'react'
import { Save, Eye, Layout, Type, Image, Palette, Star, MessageSquare, Megaphone } from 'lucide-react'
import { PageHeader, AdminInput, AdminTextarea, Toggle, Btn, SectionCard, Toast, ColorPicker } from '../../_components/ui'

const SECTIONS = [
  { id:'hero', label:'Hero Banner', icon:Layout, enabled:true },
  { id:'marquee', label:'Trust Marquee Strip', icon:Megaphone, enabled:true },
  { id:'features', label:'Features Bar', icon:Star, enabled:true },
  { id:'categories', label:'Shop by Category', icon:Layout, enabled:true },
  { id:'featured_products', label:'Featured Products', icon:Star, enabled:true },
  { id:'why_choose_us', label:'Why Choose Us', icon:MessageSquare, enabled:true },
  { id:'testimonials', label:'Testimonials', icon:Star, enabled:true },
  { id:'brands', label:'Brand Showcase', icon:Image, enabled:true },
  { id:'newsletter', label:'Newsletter Section', icon:Megaphone, enabled:true },
]

export default function HomepageEditor() {
  const [sections, setSections] = useState(SECTIONS)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [primaryColor, setPrimaryColor] = useState('var(--primary)')
  const [accentColor, setAccentColor] = useState('#C9A84C')
  const [siteTitle, setSiteTitle] = useState('Bharat Volt Electronics')
  const [tagline, setTagline] = useState('Premium Electronics for Every Indian Home')
  const [announcement, setAnnouncement] = useState('Free Installation on orders above Rs 9,999!')
  const [showAnnouncement, setShowAnnouncement] = useState(true)
  const [featuredCount, setFeaturedCount] = useState('8')
  const [activeTab, setActiveTab] = useState('layout')

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const toggleSection = (id: string) => setSections(prev => prev.map(s => s.id===id ? { ...s, enabled:!s.enabled } : s))

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    showToast('Homepage settings saved! Changes are live.')
  }

  const TABS = [
    { id:'layout', label:'Section Layout' },
    { id:'branding', label:'Branding & Colors' },
    { id:'content', label:'Site Content' },
    { id:'announcement', label:'Announcement Bar' },
  ]

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Homepage Manager" subtitle="Control what sections appear and how the homepage looks"
        actions={
          <Btn variant="primary" loading={saving} onClick={handleSave}><Save className="h-4 w-4" /> Save Changes</Btn>
        }
      />

      <div className="flex gap-1 border-b border-[var(--border)] mb-6">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={'px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-all whitespace-nowrap ' + (activeTab===t.id ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]')}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'layout' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <SectionCard title="Homepage Sections" subtitle="Toggle sections on/off and drag to reorder">
            <div className="space-y-2">
              {sections.map((s, i) => (
                <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)] hover:border-[var(--border-2)] transition-colors">
                  <span className="text-xs font-mono text-[var(--fg-muted)] w-4">{i+1}</span>
                  <div className="w-7 h-7 rounded-lg bg-[var(--surface-container-low)] flex items-center justify-center">
                    <s.icon className="h-3.5 w-3.5 text-[var(--fg-muted)]" />
                  </div>
                  <span className="text-sm font-medium text-[var(--fg)] flex-1">{s.label}</span>
                  <Toggle checked={s.enabled} onChange={() => toggleSection(s.id)} size="sm" />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Featured Products Settings">
            <div className="space-y-4">
              <AdminInput label="Number of Featured Products to Show" type="number" value={featuredCount} onChange={e => setFeaturedCount(e.target.value)} placeholder="8" />
              <div className="space-y-1">
                <label className="block text-sm font-medium text-[var(--fg)]">Product Display Style</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Grid (4 cols)', 'Grid (3 cols)', 'Carousel', 'List'].map(style => (
                    <button key={style} className="p-2.5 rounded-xl border border-[var(--border)] text-sm text-[var(--fg)] hover:border-[var(--accent)] transition-colors text-center">
                      {style}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-[var(--fg)]">Sort Featured Products By</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Manually Curated', 'Best Selling', 'Newest First', 'Highest Rated'].map(opt => (
                    <button key={opt} className={'p-2.5 rounded-xl border text-sm text-[var(--fg)] hover:border-[var(--accent)] transition-colors text-center ' + (opt==='Manually Curated' ? 'border-[var(--accent)] bg-[var(--accent)]/5' : 'border-[var(--border)]')}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      )}

      {activeTab === 'branding' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <SectionCard title="Brand Colors">
            <div className="space-y-5">
              <ColorPicker label="Primary Color (Navy)" value={primaryColor} onChange={setPrimaryColor}
                presets={['var(--primary)','#1A3460','#1E3A5F','#0F2D55','#152C4E','#003366']} />
              <ColorPicker label="Accent Color (Gold)" value={accentColor} onChange={setAccentColor}
                presets={['#C9A84C','#D4B96B','#B8943A','#E0B840','#CFB26A','#A8843A']} />
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-container-low)]">
                <div className="text-xs font-semibold text-[var(--fg-muted)] mb-2">Preview</div>
                <div className="h-10 rounded-xl mb-2" style={{ background: primaryColor }} />
                <div className="h-6 rounded-lg" style={{ background: accentColor }} />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Typography">
            <div className="space-y-3">
              {['Playfair Display', 'Cormorant Garamond', 'Libre Baskerville', 'Lora', 'Merriweather'].map(font => (
                <button key={font} className={'w-full p-3 rounded-xl border text-left transition-all ' + (font==='Playfair Display' ? 'border-[var(--accent)] bg-[var(--accent)]/5' : 'border-[var(--border)] hover:border-[var(--border-2)]')}>
                  <div style={{ fontFamily: font + ', serif' }} className="text-lg font-bold text-[var(--fg)]">Bharat Volt</div>
                  <div className="text-xs text-[var(--fg-muted)] mt-0.5">{font}</div>
                </button>
              ))}
            </div>
          </SectionCard>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="max-w-2xl space-y-5">
          <SectionCard title="Site Identity">
            <div className="space-y-4">
              <AdminInput label="Site Name" value={siteTitle} onChange={e => setSiteTitle(e.target.value)} />
              <AdminInput label="Tagline" value={tagline} onChange={e => setTagline(e.target.value)} />
            </div>
          </SectionCard>
          <SectionCard title="Contact Details">
            <div className="space-y-3">
              <AdminInput label="Phone (Toll Free)" placeholder="1800-XXX-XXXX" defaultValue="1800-XXX-XXXX" />
              <AdminInput label="Support Email" placeholder="support@bharatvolt.com" defaultValue="support@bharatvolt.com" />
              <AdminInput label="WhatsApp Number" placeholder="+91 9800000000" defaultValue="+91 9800000000" />
              <AdminInput label="Address" placeholder="Jaipur, Rajasthan" defaultValue="Jaipur, Rajasthan — 302001" />
            </div>
          </SectionCard>
          <SectionCard title="Social Media Links">
            {['Facebook','Instagram','Twitter / X','YouTube','LinkedIn'].map(s => (
              <AdminInput key={s} label={s} placeholder={'https://'} className="mb-3" />
            ))}
          </SectionCard>
        </div>
      )}

      {activeTab === 'announcement' && (
        <div className="max-w-2xl space-y-5">
          <SectionCard title="Announcement Bar">
            <div className="space-y-4">
              <Toggle checked={showAnnouncement} onChange={setShowAnnouncement} label="Show announcement bar on all pages" />
              <AdminTextarea label="Announcement Messages" value={announcement} onChange={e => setAnnouncement(e.target.value)} rows={4}
                placeholder="Enter one announcement per line. They rotate automatically." />
              <p className="text-xs text-[var(--fg-muted)]">Add emoji at the start for visual appeal. Each line rotates every 4 seconds.</p>
              <div className="p-3 rounded-xl bg-[var(--primary)] text-center">
                <span className="text-[var(--accent)] text-sm font-semibold">{announcement.split('\n')[0]}</span>
              </div>
            </div>
          </SectionCard>
        </div>
      )}
    </div>
  )
}