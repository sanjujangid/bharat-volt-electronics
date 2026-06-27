'use client'
import { useState } from 'react'
import { Save } from 'lucide-react'
import { PageHeader, AdminInput, AdminTextarea, AdminSelect, Toggle, Btn, SectionCard, Toast } from '../../_components/ui'

export default function GeneralSettings() {
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [maintenance, setMaintenance] = useState(false)
  const [guestCheckout, setGuestCheckout] = useState(true)
  const [cod, setCod] = useState(true)
  const [reviews, setReviews] = useState(true)

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    showToast('Settings saved successfully!')
  }

  return (
    <div className="max-w-2xl">
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="General Settings" actions={<Btn variant="primary" loading={saving} onClick={handleSave}><Save className="h-4 w-4" /> Save Settings</Btn>} />

      <div className="space-y-5">
        <SectionCard title="Store Information">
          <div className="space-y-3">
            <AdminInput label="Store Name" defaultValue="Bharat Volt Electronics" />
            <AdminInput label="Support Email" defaultValue="support@bharatvolt.com" />
            <AdminInput label="Support Phone" defaultValue="1800-XXX-XXXX" />
            <AdminInput label="GSTIN" defaultValue="" placeholder="27AAABB1234C1Z5" />
          </div>
        </SectionCard>

        <SectionCard title="Commerce Settings">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <AdminInput label="Free Shipping Above (Rs)" defaultValue="999" type="number" />
              <AdminInput label="Standard Shipping Charge (Rs)" defaultValue="49" type="number" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <AdminInput label="Min Order Amount (Rs)" defaultValue="299" type="number" />
              <AdminInput label="Max COD Amount (Rs)" defaultValue="50000" type="number" />
            </div>
            <div className="space-y-2">
              {[
                { label:'Enable Guest Checkout', sub:'Allow orders without account', state:guestCheckout, set:setGuestCheckout },
                { label:'Enable Cash on Delivery', sub:'COD payment method', state:cod, set:setCod },
                { label:'Enable Product Reviews', sub:'Allow customers to submit reviews', state:reviews, set:setReviews },
                { label:'Maintenance Mode', sub:'Show maintenance page to visitors', state:maintenance, set:setMaintenance },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface-container-low)] border border-[var(--border)]">
                  <div>
                    <div className="text-sm font-medium text-[var(--fg)]">{item.label}</div>
                    <div className="text-xs text-[var(--fg-muted)]">{item.sub}</div>
                  </div>
                  <Toggle checked={item.state} onChange={item.set} size="sm" />
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Low Stock Threshold">
          <AdminInput label="Alert when stock falls below" defaultValue="5" type="number" />
          <p className="text-xs text-[var(--fg-muted)] mt-2">Admins receive email alerts when product stock reaches this number.</p>
        </SectionCard>
      </div>
    </div>
  )
}