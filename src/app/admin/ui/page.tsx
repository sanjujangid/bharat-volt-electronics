'use client'
import { useState } from 'react'
import { Save, RefreshCw, Eye, Layout, Palette, Type, Grid3X3, Monitor, Smartphone, Tablet } from 'lucide-react'
import { PageHeader, Btn, SectionCard, Toggle, AdminSelect, Toast, ColorPicker } from '../_components/ui'
import { cn } from '@/lib/utils'

const PRESET_THEMES = [
  { name: 'Navy & Gold', primary: 'var(--primary)', accent: '#C9A84C', bg: '#FAFAF8', label: 'Current' },
  { name: 'Midnight & Emerald', primary: '#0F172A', accent: '#10B981', bg: '#F8FAFC', label: '' },
  { name: 'Crimson & Gold', primary: '#7F1D1D', accent: '#F59E0B', bg: '#FFFBF5', label: '' },
  { name: 'Forest & Amber', primary: '#14532D', accent: '#D97706', bg: '#F9FAF5', label: '' },
  { name: 'Royal & Silver', primary: '#312E81', accent: '#94A3B8', bg: '#F8F8FF', label: '' },
  { name: 'Slate & Coral', primary: '#1E293B', accent: '#F97316', bg: '#FAFAFA', label: '' },
]

const CARD_STYLES = ['Rounded (xl)', 'Sharp', 'Pill', 'Soft Shadow', 'Border Only', 'Glass']
const BUTTON_STYLES = ['Rounded', 'Square', 'Pill', 'Outlined', 'Gradient', 'Ghost']
const PRODUCT_LAYOUTS = ['4-Column Grid', '3-Column Grid', '2-Column Grid', 'Masonry', 'List View', 'Magazine']
const FONTS = ['Playfair + DM Sans', 'Cormorant + Nunito', 'Libre Baskerville + Lato', 'Merriweather + Inter', 'Lora + Open Sans']

export default function UIBuilder() {
  const [primary, setPrimary] = useState('var(--primary)')
  const [accent, setAccent] = useState('#C9A84C')
  const [bg, setBg] = useState('#FAFAF8')
  const [cardStyle, setCardStyle] = useState('Rounded (xl)')
  const [btnStyle, setBtnStyle] = useState('Rounded')
  const [productLayout, setProductLayout] = useState('4-Column Grid')
  const [font, setFont] = useState('Playfair + DM Sans')
  const [darkMode, setDarkMode] = useState(false)
  const [viewport, setViewport] = useState<'desktop'|'tablet'|'mobile'>('desktop')
  const [toast, setToast] = useState('')
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('colors')

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const applyPreset = (preset: typeof PRESET_THEMES[0]) => {
    setPrimary(preset.primary); setAccent(preset.accent); setBg(preset.bg)
    showToast(`Applied "${preset.name}" theme`)
  }

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 900))
    setSaving(false)
    showToast('UI settings saved! Your storefront has been updated.')
  }

  const radius = cardStyle === 'Sharp' ? '0' : cardStyle === 'Pill' ? '24px' : cardStyle === 'Rounded (xl)' ? '16px' : '12px'
  const btnRadius = btnStyle === 'Square' ? '4px' : btnStyle === 'Pill' ? '9999px' : '10px'

  const TABS = [
    { id: 'colors', label: 'Colors & Theme' },
    { id: 'typography', label: 'Typography' },
    { id: 'components', label: 'Components' },
    { id: 'layout', label: 'Product Layout' },
  ]

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader
        title="UI & Theme Builder"
        subtitle="Visually customise your storefront — preview changes in real-time"
        actions={
          <>
            <Btn variant="secondary" onClick={() => { setPrimary('var(--primary)'); setAccent('#C9A84C'); setBg('#FAFAF8'); showToast('Reset to defaults') }}>
              <RefreshCw className="h-4 w-4" /> Reset
            </Btn>
            <Btn variant="primary" loading={saving} onClick={handleSave}>
              <Save className="h-4 w-4" /> Save & Publish
            </Btn>
          </>
        }
      />

      <div className="grid xl:grid-cols-5 gap-6">
        {/* Controls panel */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex gap-1 border-b border-[var(--border)] overflow-x-auto hide-scroll">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={cn('px-3 py-2.5 text-xs font-semibold border-b-2 -mb-px whitespace-nowrap transition-all',
                  activeTab === t.id ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]'
                )}>
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'colors' && (
            <div className="space-y-5">
              <SectionCard title="Quick Presets">
                <div className="grid grid-cols-2 gap-2">
                  {PRESET_THEMES.map(p => (
                    <button key={p.name} onClick={() => applyPreset(p)}
                      className={cn('relative p-3 rounded-xl border-2 transition-all text-left', primary === p.primary ? 'border-[var(--accent)]' : 'border-[var(--border)] hover:border-[var(--border-2)]')}>
                      <div className="flex gap-1 mb-2">
                        <div className="w-5 h-5 rounded-full shadow-sm border border-white/20" style={{ background: p.primary }} />
                        <div className="w-5 h-5 rounded-full shadow-sm border border-white/20" style={{ background: p.accent }} />
                        <div className="w-5 h-5 rounded-full shadow-sm border border-[var(--border)]" style={{ background: p.bg }} />
                      </div>
                      <div className="text-xs font-semibold text-[var(--fg)]">{p.name}</div>
                      {p.label && <span className="absolute top-2 right-2 text-[0.6rem] bg-[var(--accent)] text-[var(--primary)] px-1.5 py-0.5 rounded-full font-bold">{p.label}</span>}
                    </button>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Custom Colors">
                <div className="space-y-5">
                  <ColorPicker label="Primary Color" value={primary} onChange={setPrimary}
                    presets={['var(--primary)','#1E293B','#7F1D1D','#14532D','#312E81','#1E3A5F']} />
                  <ColorPicker label="Accent Color" value={accent} onChange={setAccent}
                    presets={['#C9A84C','#10B981','#F59E0B','#D97706','#F97316','#EF4444']} />
                  <ColorPicker label="Background" value={bg} onChange={setBg}
                    presets={['#FAFAF8','#F8FAFC','#FFFBF5','#F9FAF5','#F8F8FF','#FAFAFA']} />
                </div>
              </SectionCard>

              <SectionCard title="Mode">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm text-[var(--fg)]">Default Dark Mode</div>
                    <div className="text-xs text-[var(--fg-muted)] mt-0.5">Start in dark mode for new visitors</div>
                  </div>
                  <Toggle checked={darkMode} onChange={setDarkMode} />
                </div>
              </SectionCard>
            </div>
          )}

          {activeTab === 'typography' && (
            <SectionCard title="Font Pairing">
              <div className="space-y-2">
                {FONTS.map(f => (
                  <button key={f} onClick={() => setFont(f)}
                    className={cn('w-full p-3 rounded-xl border-2 text-left transition-all', font === f ? 'border-[var(--accent)] bg-[var(--accent)]/5' : 'border-[var(--border)] hover:border-[var(--border-2)]')}>
                    <div className="text-base font-bold text-[var(--fg)] mb-0.5" style={{ fontFamily: f.split(' + ')[0] + ', serif' }}>
                      Bharat Volt Electronics
                    </div>
                    <div className="text-xs text-[var(--fg-muted)]">{f}</div>
                  </button>
                ))}
              </div>
            </SectionCard>
          )}

          {activeTab === 'components' && (
            <div className="space-y-4">
              <SectionCard title="Card Style">
                <div className="grid grid-cols-2 gap-2">
                  {CARD_STYLES.map(s => (
                    <button key={s} onClick={() => setCardStyle(s)}
                      className={cn('p-3 text-sm rounded-xl border-2 transition-all', cardStyle === s ? 'border-[var(--accent)] bg-[var(--accent)]/5 font-semibold text-[var(--accent)]' : 'border-[var(--border)] text-[var(--fg)] hover:border-[var(--border-2)]')}>
                      {s}
                    </button>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Button Style">
                <div className="grid grid-cols-2 gap-2">
                  {BUTTON_STYLES.map(s => (
                    <button key={s} onClick={() => setBtnStyle(s)}
                      className={cn('p-3 text-sm rounded-xl border-2 transition-all', btnStyle === s ? 'border-[var(--accent)] bg-[var(--accent)]/5 font-semibold text-[var(--accent)]' : 'border-[var(--border)] text-[var(--fg)] hover:border-[var(--border-2)]')}>
                      {s}
                    </button>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {activeTab === 'layout' && (
            <SectionCard title="Product Grid Layout">
              <div className="space-y-2">
                {PRODUCT_LAYOUTS.map(l => (
                  <button key={l} onClick={() => setProductLayout(l)}
                    className={cn('w-full p-3 text-sm rounded-xl border-2 text-left transition-all', productLayout === l ? 'border-[var(--accent)] bg-[var(--accent)]/5 font-semibold text-[var(--accent)]' : 'border-[var(--border)] text-[var(--fg)] hover:border-[var(--border-2)]')}>
                    {l}
                  </button>
                ))}
              </div>
            </SectionCard>
          )}
        </div>

        {/* Live Preview */}
        <div className="xl:col-span-3">
          <div className="sticky top-4">
            {/* Viewport toggle */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-[var(--fg)]">Live Preview</span>
              <div className="flex items-center gap-1 border border-[var(--border)] rounded-xl overflow-hidden">
                {[
                  { id: 'desktop' as const, icon: Monitor },
                  { id: 'tablet' as const, icon: Tablet },
                  { id: 'mobile' as const, icon: Smartphone },
                ].map(v => (
                  <button key={v.id} onClick={() => setViewport(v.id)}
                    className={cn('p-2 transition-colors', viewport === v.id ? 'bg-[var(--primary)] text-white' : 'text-[var(--fg-muted)] hover:bg-[var(--surface-container-low)]')}>
                    <v.icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Preview frame */}
            <div className={cn('transition-all mx-auto overflow-hidden rounded-2xl border-2 border-[var(--border)] shadow-[var(--shadow-xl)]',
              viewport === 'mobile' ? 'max-w-[375px]' : viewport === 'tablet' ? 'max-w-[768px]' : 'w-full'
            )}>
              {/* Simulated page */}
              <div className="overflow-hidden" style={{ background: bg, fontFamily: font.split(' + ')[1] + ', sans-serif' }}>
                {/* Mini nav */}
                <div className="px-4 py-3 flex items-center justify-between" style={{ background: primary }}>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded" style={{ background: accent, opacity: 0.8 }} />
                    <span className="text-xs font-bold text-white" style={{ fontFamily: font.split(' + ')[0] + ', serif' }}>Bharat Volt</span>
                  </div>
                  <div className="flex gap-2">
                    {['Products','About','Contact'].map(n => <span key={n} className="text-[0.6rem] text-white/60">{n}</span>)}
                  </div>
                  <div className="flex gap-1.5">
                    {[1,2,3].map(i => <div key={i} className="w-5 h-5 rounded" style={{ background: 'rgba(255,255,255,0.1)' }} />)}
                  </div>
                </div>

                {/* Mini hero */}
                <div className="px-4 py-6 text-center" style={{ background: `linear-gradient(135deg, ${primary}ee, ${primary}99)` }}>
                  <div className="text-[0.6rem] font-bold uppercase tracking-wider mb-1" style={{ color: accent }}>Best Seller</div>
                  <div className="text-sm font-bold text-white mb-1" style={{ fontFamily: font.split(' + ')[0] + ', serif' }}>Premium Kitchen <span style={{ color: accent }}>Chimneys</span></div>
                  <div className="text-[0.6rem] text-white/60 mb-3">Auto-clean technology · 1500 m³/h suction</div>
                  <div className="flex gap-2 justify-center">
                    <button className="px-3 py-1.5 text-[0.65rem] font-bold transition-all" style={{ background: accent, color: primary, borderRadius: btnRadius }}>Shop Now</button>
                    <button className="px-3 py-1.5 text-[0.65rem] font-medium border border-white/30 text-white" style={{ borderRadius: btnRadius, background: 'rgba(255,255,255,0.1)' }}>Learn More</button>
                  </div>
                </div>

                {/* Product grid preview */}
                <div className="p-4">
                  <div className="text-xs font-bold text-center mb-3" style={{ color: primary, fontFamily: font.split(' + ')[0] + ', serif' }}>Featured Products</div>
                  <div className={cn('gap-2', productLayout.includes('4') ? 'grid grid-cols-4' : productLayout.includes('3') ? 'grid grid-cols-3' : productLayout.includes('2') || productLayout === 'Masonry' ? 'grid grid-cols-2' : 'flex flex-col')} style={{ display: productLayout === 'List View' ? 'flex' : 'grid' }}>
                    {[
                      { name: 'KENT RO Purifier', price: '₹18,999', badge: 'Best Seller', emoji: '💧' },
                      { name: 'Faber Chimney', price: '₹15,999', badge: 'Top Rated', emoji: '🪭' },
                      { name: 'Solar 3kW', price: '₹89,999', badge: '30% Off', emoji: '☀️' },
                      { name: 'Smart Home Kit', price: '₹7,999', badge: 'IoT', emoji: '⚡' },
                    ].slice(0, productLayout.includes('4') ? 4 : productLayout.includes('3') ? 3 : 2).map((p, i) => (
                      <div key={i} className="overflow-hidden" style={{ borderRadius: radius, border: '1px solid rgba(0,0,0,0.08)', background: 'white' }}>
                        {productLayout === 'List View' ? (
                          <div className="flex gap-2 p-2">
                            <div className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0 text-lg" style={{ background: `${primary}12` }}>{p.emoji}</div>
                            <div className="flex-1 min-w-0">
                              <div className="text-[0.55rem] font-bold truncate" style={{ color: primary }}>{p.name}</div>
                              <div className="text-[0.6rem] font-bold" style={{ color: primary }}>{p.price}</div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="aspect-square flex items-center justify-center text-2xl" style={{ background: `${primary}08` }}>
                              {p.emoji}
                              <div className="absolute top-1 left-1 text-[0.5rem] font-bold px-1 py-0.5 text-white" style={{ background: accent, borderRadius: '4px' }}>{p.badge}</div>
                            </div>
                            <div className="p-1.5">
                              <div className="text-[0.55rem] font-semibold truncate" style={{ color: primary }}>{p.name}</div>
                              <div className="text-[0.6rem] font-bold mt-0.5" style={{ color: primary }}>{p.price}</div>
                              <button className="w-full mt-1 py-0.5 text-[0.5rem] font-bold text-white" style={{ background: primary, borderRadius: btnRadius }}>Add to Cart</button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer strip */}
                <div className="px-4 py-3 text-center" style={{ background: primary }}>
                  <div className="text-[0.55rem] text-white/40">© 2025 Bharat Volt Electronics · Jaipur, India</div>
                </div>
              </div>
            </div>

            {/* Current settings summary */}
            <div className="mt-3 p-3 rounded-xl bg-[var(--surface-container-low)] border border-[var(--border)]">
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { label: 'Font', value: font.split(' + ')[0] },
                  { label: 'Cards', value: cardStyle },
                  { label: 'Layout', value: productLayout.split('-')[0].trim() },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-[0.65rem] text-[var(--fg-muted)]">{s.label}</div>
                    <div className="text-xs font-semibold text-[var(--fg)] truncate">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}