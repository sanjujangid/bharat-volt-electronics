'use client'
import { useState } from 'react'
import { Save, Plus, Trash2 } from 'lucide-react'
import { PageHeader, AdminInput, Toggle, Btn, SectionCard, Toast } from '../../_components/ui'

const INIT_ZONES = [
  { id:'1', name:'Metro Cities', cities:'Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, Pune', charge:0, days:'1-2' },
  { id:'2', name:'Tier 1 Cities', cities:'Jaipur, Ahmedabad, Surat, Lucknow, Kanpur, Nagpur', charge:0, days:'2-3' },
  { id:'3', name:'Rest of India', cities:'All other pincodes', charge:49, days:'4-7' },
  { id:'4', name:'Remote Areas', cities:'NE States, J&K, Andaman, Lakshadweep', charge:99, days:'7-12' },
]

export default function ShippingSettings() {
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [zones, setZones] = useState(INIT_ZONES)
  const [freeThreshold, setFreeThreshold] = useState('999')
  const [sameDay, setSameDay] = useState(false)
  const [tracking, setTracking] = useState(true)
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }
  const handleSave = async () => { setSaving(true); await new Promise(r => setTimeout(r, 800)); setSaving(false); showToast('Shipping settings saved!') }

  const updateZone = (id: string, field: string, val: string) => setZones(prev => prev.map(z => z.id===id ? { ...z, [field]:val } : z))

  return (
    <div className="max-w-2xl">
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Shipping Settings" actions={<Btn variant="primary" loading={saving} onClick={handleSave}><Save className="h-4 w-4" /> Save</Btn>} />
      <div className="space-y-5">
        <SectionCard title="Free Shipping Threshold">
          <div className="space-y-3">
            <AdminInput label="Free shipping on orders above (Rs)" value={freeThreshold} onChange={e => setFreeThreshold(e.target.value)} type="number" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-[var(--fg)]">Same-Day Delivery</div>
                <div className="text-xs text-[var(--fg-muted)]">Available in Jaipur for orders before 12PM</div>
              </div>
              <Toggle checked={sameDay} onChange={setSameDay} size="sm" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-[var(--fg)]">Real-Time Tracking</div>
                <div className="text-xs text-[var(--fg-muted)]">Send tracking SMS on dispatch</div>
              </div>
              <Toggle checked={tracking} onChange={setTracking} size="sm" />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Shipping Zones" subtitle="Configure charges and timelines by region">
          <div className="space-y-4">
            {zones.map(zone => (
              <div key={zone.id} className="p-4 rounded-xl border border-[var(--border)] space-y-3">
                <div className="flex items-center justify-between">
                  <AdminInput label="Zone Name" value={zone.name} onChange={e => updateZone(zone.id, 'name', e.target.value)} className="flex-1 mr-3" />
                  <button onClick={() => setZones(prev => prev.filter(z => z.id !== zone.id))} className="p-2 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 mt-5">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <AdminInput label="Cities / Coverage" value={zone.cities} onChange={e => updateZone(zone.id, 'cities', e.target.value)} placeholder="City names or All" />
                <div className="grid grid-cols-2 gap-3">
                  <AdminInput label="Charge (Rs, 0 = free)" type="number" value={String(zone.charge)} onChange={e => updateZone(zone.id, 'charge', e.target.value)} />
                  <AdminInput label="Delivery Days" value={zone.days} onChange={e => updateZone(zone.id, 'days', e.target.value)} placeholder="3-5" />
                </div>
              </div>
            ))}
            <Btn variant="secondary" size="sm" onClick={() => setZones(prev => [...prev, { id:Date.now().toString(), name:'New Zone', cities:'', charge:49, days:'5-7' }])}>
              <Plus className="h-4 w-4" /> Add Zone
            </Btn>
          </div>
        </SectionCard>

        <SectionCard title="Courier Partners">
          <div className="space-y-2">
            {['DTDC', 'Blue Dart', 'Delhivery', 'Ekart', 'Xpressbees'].map(courier => (
              <div key={courier} className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0">
                <span className="text-sm font-medium text-[var(--fg)]">{courier}</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="text-xs text-green-600 font-medium">Active</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}