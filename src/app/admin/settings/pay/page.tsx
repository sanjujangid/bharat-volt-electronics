'use client'
import { useState } from 'react'
import { Save, CreditCard, Eye, EyeOff } from 'lucide-react'
import { PageHeader, AdminInput, Toggle, Btn, SectionCard, Toast } from '../../_components/ui'

export default function PaymentSettings() {
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [showSecret, setShowSecret] = useState(false)
  const [razorpay, setRazorpay] = useState(true)
  const [cod, setCod] = useState(true)
  const [emi, setEmi] = useState(true)
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }
  const handleSave = async () => { setSaving(true); await new Promise(r => setTimeout(r, 800)); setSaving(false); showToast('Payment settings saved!') }

  return (
    <div className="max-w-2xl">
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Payment Settings" actions={<Btn variant="primary" loading={saving} onClick={handleSave}><Save className="h-4 w-4" /> Save</Btn>} />
      <div className="space-y-5">
        <SectionCard title="Razorpay" subtitle="Primary payment gateway for UPI, Cards, Net Banking">
          <div className="space-y-3">
            <Toggle checked={razorpay} onChange={setRazorpay} label="Enable Razorpay" />
            {razorpay && (
              <>
                <AdminInput label="Key ID" defaultValue="rzp_test_xxxxxxxxxxxx" placeholder="rzp_live_..." />
                <div className="relative">
                  <AdminInput label="Key Secret" type={showSecret ? 'text' : 'password'} defaultValue="xxxxxxxxxxxxxxxxxxxx" />
                  <button onClick={() => setShowSecret(!showSecret)} className="absolute right-3 top-8 text-[var(--fg-muted)] hover:text-[var(--fg)]">
                    {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <AdminInput label="Webhook Secret" type="password" defaultValue="" placeholder="Used to verify webhook signatures" />
                <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-700">
                  Configure webhook URL in Razorpay Dashboard: https://bharatvolt.com/api/hooks/rzp
                </div>
              </>
            )}
          </div>
        </SectionCard>

        <SectionCard title="Cash on Delivery">
          <div className="space-y-3">
            <Toggle checked={cod} onChange={setCod} label="Enable Cash on Delivery" />
            {cod && (
              <AdminInput label="Maximum COD Order Amount (Rs)" defaultValue="50000" type="number" />
            )}
          </div>
        </SectionCard>

        <SectionCard title="EMI Options">
          <div className="space-y-3">
            <Toggle checked={emi} onChange={setEmi} label="Enable EMI Payment" />
            {emi && (
              <AdminInput label="Minimum Order for EMI (Rs)" defaultValue="5000" type="number" />
            )}
          </div>
        </SectionCard>

        <SectionCard title="Supported Methods">
          <div className="grid grid-cols-3 gap-2">
            {['UPI', 'Visa', 'Mastercard', 'RuPay', 'Net Banking', 'Wallets'].map(m => (
              <div key={m} className="flex items-center gap-1.5 p-2 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--fg)]">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />{m}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}