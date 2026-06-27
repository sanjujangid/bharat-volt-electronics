'use client'
import { useState } from 'react'
import { Plus, Edit, Trash2, Copy, Check } from 'lucide-react'
import { PageHeader, StatusBadge, Btn, Modal, AdminInput, AdminTextarea, AdminSelect, Toggle, Toast, ConfirmDialog } from '../_components/ui'

const INIT = [
  { id:'1', code:'BV10', type:'PERCENTAGE', value:10, minOrder:2000, maxDiscount:5000, usageLimit:1000, usedCount:47, isActive:true, expiresAt:'2025-12-31', desc:'10% off all orders' },
  { id:'2', code:'FIRST15', type:'PERCENTAGE', value:15, minOrder:1000, maxDiscount:3000, usageLimit:500, usedCount:123, isActive:true, expiresAt:'2025-12-31', desc:'15% off first order' },
  { id:'3', code:'SOLAR20', type:'FLAT', value:20000, minOrder:80000, maxDiscount:0, usageLimit:50, usedCount:8, isActive:true, expiresAt:'2025-06-30', desc:'Rs 20,000 flat off solar' },
  { id:'4', code:'FREESHIP', type:'FREE_SHIPPING', value:0, minOrder:0, maxDiscount:0, usageLimit:100, usedCount:34, isActive:true, expiresAt:'2025-04-30', desc:'Free shipping any order' },
  { id:'5', code:'DIWALI25', type:'PERCENTAGE', value:25, minOrder:5000, maxDiscount:8000, usageLimit:200, usedCount:0, isActive:false, expiresAt:'2025-11-15', desc:'Diwali special 25% off' },
]

const EMPTY = { code:'', type:'PERCENTAGE', value:'', minOrder:'0', maxDiscount:'', usageLimit:'', isActive:true, expiresAt:'', desc:'' }

export default function CouponsPage() {
  const [coupons, setCoupons] = useState(INIT)
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [toast, setToast] = useState('')
  const [confirmDel, setConfirmDel] = useState<any>(null)
  const [copied, setCopied] = useState('')

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const setF = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }))

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true) }
  const openEdit = (c: any) => { setEditing(c); setForm({ code:c.code, type:c.type, value:String(c.value), minOrder:String(c.minOrder), maxDiscount:String(c.maxDiscount), usageLimit:String(c.usageLimit), isActive:c.isActive, expiresAt:c.expiresAt, desc:c.desc }); setModal(true) }
  const handleSave = () => {
    if (!form.code.trim() || !form.value) return
    if (editing) { setCoupons(prev => prev.map(c => c.id===editing.id ? { ...c, ...form, value:Number(form.value), minOrder:Number(form.minOrder), maxDiscount:Number(form.maxDiscount), usageLimit:Number(form.usageLimit) } : c)); showToast('Coupon updated!') }
    else { setCoupons(prev => [...prev, { id:Date.now().toString(), ...form, value:Number(form.value), minOrder:Number(form.minOrder), maxDiscount:Number(form.maxDiscount), usageLimit:Number(form.usageLimit), usedCount:0 }]); showToast('Coupon created!') }
    setModal(false)
  }
  const copyCode = (code: string) => { navigator.clipboard.writeText(code).catch(()=>{}); setCopied(code); setTimeout(()=>setCopied(''), 2000) }
  const deleteCoupon = (id: string) => { setCoupons(prev => prev.filter(c => c.id!==id)); showToast('Coupon deleted') }

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      {confirmDel && <ConfirmDialog open title={'Delete coupon ' + confirmDel.code + '?'} description="This cannot be undone." onClose={() => setConfirmDel(null)} onConfirm={() => { deleteCoupon(confirmDel.id); setConfirmDel(null) }} confirmLabel="Delete" danger />}
      <PageHeader title="Coupons" subtitle={coupons.length + ' coupon codes'} actions={<Btn variant="primary" onClick={openAdd}><Plus className="h-4 w-4" /> New Coupon</Btn>} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map(c => (
          <div key={c.id} className="card-base p-5 group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-lg text-[var(--fg)]">{c.code}</span>
                <button onClick={() => copyCode(c.code)} className="p-1 rounded hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] transition-colors">
                  {copied === c.code ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
              <StatusBadge status={c.isActive ? 'ACTIVE' : 'INACTIVE'} />
            </div>
            <p className="text-sm text-[var(--fg-muted)] mb-3">{c.desc}</p>
            <div className="space-y-1 text-xs text-[var(--fg-muted)] mb-4">
              <div>Type: <span className="font-semibold text-[var(--fg)]">{c.type}</span></div>
              <div>Value: <span className="font-semibold text-[var(--fg)]">{c.type==='PERCENTAGE' ? c.value + '%' : c.type==='FLAT' ? 'Rs ' + c.value.toLocaleString('en-IN') : 'Free Shipping'}</span></div>
              {c.minOrder > 0 && <div>Min Order: <span className="font-semibold text-[var(--fg)]">Rs {c.minOrder.toLocaleString('en-IN')}</span></div>}
              <div>Used: <span className="font-semibold text-[var(--fg)]">{c.usedCount}/{c.usageLimit || 'unlimited'}</span></div>
              {c.expiresAt && <div>Expires: <span className="font-semibold text-[var(--fg)]">{c.expiresAt}</span></div>}
            </div>
            {c.usageLimit > 0 && (
              <div className="mb-4">
                <div className="flex justify-between text-[0.65rem] text-[var(--fg-muted)] mb-1">
                  <span>Usage</span><span>{Math.round(c.usedCount/c.usageLimit*100)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: Math.min(100,Math.round(c.usedCount/c.usageLimit*100)) + '%' }} />
                </div>
              </div>
            )}
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => openEdit(c)} className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[var(--surface-container-low)] text-[var(--fg)] text-xs font-medium hover:bg-[var(--surface-container)] transition-colors"><Edit className="h-3.5 w-3.5" /> Edit</button>
              <button onClick={() => setConfirmDel(c)} className="p-1.5 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Coupon' : 'New Coupon'}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <AdminInput label="Code" required value={form.code} onChange={e => setF('code', e.target.value.toUpperCase())} placeholder="BV10" />
            <AdminSelect label="Type" value={form.type} onChange={v => setF('type', v)} options={[{value:'PERCENTAGE',label:'Percentage %'},{value:'FLAT',label:'Flat Amount'},{value:'FREE_SHIPPING',label:'Free Shipping'}]} className="w-full" />
          </div>
          {form.type !== 'FREE_SHIPPING' && <AdminInput label={form.type==='PERCENTAGE' ? 'Discount %' : 'Discount Amount (Rs)'} type="number" value={form.value} onChange={e => setF('value', e.target.value)} placeholder={form.type==='PERCENTAGE' ? '10' : '500'} />}
          <div className="grid grid-cols-2 gap-4">
            <AdminInput label="Min Order (Rs)" type="number" value={form.minOrder} onChange={e => setF('minOrder', e.target.value)} placeholder="0" />
            {form.type === 'PERCENTAGE' && <AdminInput label="Max Discount (Rs)" type="number" value={form.maxDiscount} onChange={e => setF('maxDiscount', e.target.value)} placeholder="5000" />}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <AdminInput label="Usage Limit" type="number" value={form.usageLimit} onChange={e => setF('usageLimit', e.target.value)} placeholder="1000" />
            <AdminInput label="Expires" type="date" value={form.expiresAt} onChange={e => setF('expiresAt', e.target.value)} />
          </div>
          <AdminInput label="Description" value={form.desc} onChange={e => setF('desc', e.target.value)} placeholder="Brief description" />
          <Toggle checked={form.isActive} onChange={v => setF('isActive', v)} label="Active" />
          <div className="flex gap-3 justify-end pt-2"><Btn variant="secondary" onClick={() => setModal(false)}>Cancel</Btn><Btn variant="primary" onClick={handleSave}>Save Coupon</Btn></div>
        </div>
      </Modal>
    </div>
  )
}