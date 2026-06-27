'use client'
import { useState } from 'react'
import { Save, Bell, Mail, MessageSquare } from 'lucide-react'
import { PageHeader, AdminInput, Toggle, Btn, SectionCard, Toast } from '../../_components/ui'

export default function NotificationSettings() {
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }
  const handleSave = async () => { setSaving(true); await new Promise(r => setTimeout(r, 800)); setSaving(false); showToast('Notification settings saved!') }

  const CUSTOMER_NOTIFS = [
    { key: 'order_confirm', label: 'Order Confirmation', desc: 'Sent immediately after order is placed', defaultOn: true },
    { key: 'payment_confirm', label: 'Payment Confirmation', desc: 'After successful payment', defaultOn: true },
    { key: 'order_shipped', label: 'Shipment Notification', desc: 'When order is dispatched with tracking', defaultOn: true },
    { key: 'out_for_delivery', label: 'Out for Delivery', desc: 'Same day delivery notification', defaultOn: true },
    { key: 'order_delivered', label: 'Delivery Confirmation', desc: 'After successful delivery', defaultOn: true },
    { key: 'review_request', label: 'Review Request', desc: '3 days after delivery', defaultOn: false },
    { key: 'welcome', label: 'Welcome Email', desc: 'After account creation', defaultOn: true },
    { key: 'password_reset', label: 'Password Reset', desc: 'When password reset is requested', defaultOn: true },
  ]

  const ADMIN_NOTIFS = [
    { key: 'new_order', label: 'New Order Alert', desc: 'For every new order placed' },
    { key: 'low_stock', label: 'Low Stock Alert', desc: 'When product falls below threshold' },
    { key: 'new_review', label: 'New Review Submitted', desc: 'When a review needs approval' },
    { key: 'new_customer', label: 'New Customer Signup', desc: 'When a new account is created' },
    { key: 'refund_request', label: 'Refund Request', desc: 'When customer requests a refund' },
  ]

  const [customerToggles, setCustomerToggles] = useState<Record<string,boolean>>(
    Object.fromEntries(CUSTOMER_NOTIFS.map(n => [n.key, n.defaultOn]))
  )
  const [adminToggles, setAdminToggles] = useState<Record<string,boolean>>(
    Object.fromEntries(ADMIN_NOTIFS.map(n => [n.key, true]))
  )

  return (
    <div className="max-w-2xl">
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Notification Settings" actions={<Btn variant="primary" loading={saving} onClick={handleSave}><Save className="h-4 w-4" /> Save</Btn>} />
      <div className="space-y-5">
        <SectionCard title="Email Configuration">
          <div className="space-y-3">
            <AdminInput label="From Email" defaultValue="noreply@bharatvolt.com" />
            <AdminInput label="From Name" defaultValue="Bharat Volt Electronics" />
            <AdminInput label="Reply-To" defaultValue="support@bharatvolt.com" />
            <AdminInput label="Resend API Key" type="password" defaultValue="" placeholder="re_xxxxxxxxxxxx" />
          </div>
        </SectionCard>

        <SectionCard title="Customer Notifications" subtitle="Emails sent automatically to customers">
          <div className="space-y-2">
            {CUSTOMER_NOTIFS.map(n => (
              <div key={n.key} className="flex items-center justify-between py-2.5 border-b border-[var(--border)] last:border-0">
                <div>
                  <div className="text-sm font-medium text-[var(--fg)]">{n.label}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{n.desc}</div>
                </div>
                <Toggle checked={customerToggles[n.key]} onChange={v => setCustomerToggles(prev => ({ ...prev, [n.key]: v }))} size="sm" />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Admin Alerts" subtitle="Notifications sent to the admin email">
          <div className="mb-3">
            <AdminInput label="Admin Email" defaultValue="admin@bharatvolt.com" />
          </div>
          <div className="space-y-2">
            {ADMIN_NOTIFS.map(n => (
              <div key={n.key} className="flex items-center justify-between py-2.5 border-b border-[var(--border)] last:border-0">
                <div>
                  <div className="text-sm font-medium text-[var(--fg)]">{n.label}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{n.desc}</div>
                </div>
                <Toggle checked={adminToggles[n.key]} onChange={v => setAdminToggles(prev => ({ ...prev, [n.key]: v }))} size="sm" />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}