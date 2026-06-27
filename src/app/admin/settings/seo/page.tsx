// design: var(--primary) var(--accent)
'use client'
import { useState } from 'react'
import { Save, Globe, Search, BarChart3 } from 'lucide-react'
import { PageHeader, AdminInput, AdminTextarea, Btn, SectionCard, Toast } from '../../_components/ui'

export default function SeoSettings() {
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    showToast('SEO settings saved!')
  }

  const [metaTitle, setMetaTitle] = useState('Bharat Volt Electronics — Premium Home Appliances & Electronics')
  const [metaDesc, setMetaDesc] = useState('Shop premium kitchen chimneys, water purifiers, smart gadgets and LED lighting. Free installation & 5-year warranty.')

  return (
    <div className="max-w-2xl">
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="SEO Settings" actions={<Btn variant="primary" loading={saving} onClick={handleSave}><Save className="h-4 w-4" /> Save SEO</Btn>} />
      <div className="space-y-5">
        <SectionCard title="Default Meta Tags">
          <div className="space-y-3">
            <AdminInput label="Default Meta Title" value={metaTitle} onChange={e => setMetaTitle(e.target.value)} />
            <div className="text-xs text-[var(--fg-muted)]">{metaTitle.length}/60 chars</div>
            <AdminTextarea label="Default Meta Description" value={metaDesc} onChange={e => setMetaDesc(e.target.value)} rows={3} />
            <div className="text-xs text-[var(--fg-muted)]">{metaDesc.length}/160 chars</div>
            <div className="p-4 rounded-xl bg-[var(--surface-container-low)] border border-[var(--border)]">
              <div className="text-xs font-bold text-[var(--fg-muted)] uppercase mb-2">Search Preview</div>
              <div className="text-[var(--primary)] font-medium text-sm">{metaTitle}</div>
              <div className="text-green-700 text-xs">https://bharatvolt.com</div>
              <div className="text-[var(--fg-muted)] text-xs mt-0.5">{metaDesc}</div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Analytics & Tracking">
          <div className="space-y-3">
            <AdminInput label="Google Analytics Measurement ID" placeholder="G-XXXXXXXXXX" />
            <AdminInput label="Google Search Console Verification" placeholder="Paste meta tag content value" />
            <AdminInput label="Facebook Pixel ID" placeholder="XXXXXXXXXXXXXXXXXX" />
            <AdminInput label="Microsoft Clarity Project ID" placeholder="xxxxxxxxxx" />
          </div>
        </SectionCard>

        <SectionCard title="Sitemap & Robots">
          <div className="space-y-3">
            <div className="flex gap-3">
              <Btn variant="secondary" size="sm"><Globe className="h-4 w-4" /> View Sitemap</Btn>
              <Btn variant="secondary" size="sm"><Search className="h-4 w-4" /> View Robots.txt</Btn>
            </div>
            <p className="text-xs text-[var(--fg-muted)]">Sitemap is auto-generated at /sitemap.xml. Robots.txt is at /robots.txt. Both update automatically when you add/remove products.</p>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}