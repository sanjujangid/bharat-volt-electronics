'use client'
import { useState } from 'react'
import { Plus, Edit, Trash2, Package } from 'lucide-react'
import { PageHeader, SearchBar, StatusBadge, Btn, Modal, AdminInput, AdminTextarea, Toggle, Toast, ConfirmDialog } from '../_components/ui'

const INIT = [
  { id:'1', name:'Kitchen Chimneys', slug:'chimneys', description:'Auto-clean technology, powerful suction', products:3, isActive:true, sortOrder:1 },
  { id:'2', name:'Water Purifiers', slug:'ro', description:'RO+UV+UF+Alkaline purification', products:3, isActive:true, sortOrder:2 },
  { id:'3', name:'Solar Equipment', slug:'solar', description:'Government-subsidised solar solutions', products:3, isActive:true, sortOrder:3 },
  { id:'4', name:'Smart Gadgets', slug:'gadgets', description:'AI-powered home automation', products:3, isActive:true, sortOrder:4 },
  { id:'5', name:'LED Lighting', slug:'lighting', description:'BEE 5-star rated energy-efficient LEDs', products:3, isActive:true, sortOrder:5 },
]

export default function CategoriesPage() {
  const [cats, setCats] = useState(INIT)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState({ name:'', slug:'', description:'', isActive:true, sortOrder:0 })
  const [toast, setToast] = useState('')
  const [confirmDel, setConfirmDel] = useState<any>(null)

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const setF = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }))
  const filtered = cats.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()))

  const openAdd = () => { setEditing(null); setForm({ name:'', slug:'', description:'', isActive:true, sortOrder:cats.length+1 }); setModal(true) }
  const openEdit = (c: any) => { setEditing(c); setForm({ name:c.name, slug:c.slug, description:c.description, isActive:c.isActive, sortOrder:c.sortOrder }); setModal(true) }
  const handleSave = () => {
    if (!form.name.trim()) return
    if (editing) { setCats(prev => prev.map(c => c.id===editing.id ? { ...c, ...form } : c)); showToast('Category updated!') }
    else { setCats(prev => [...prev, { id:Date.now().toString(), ...form, products:0 }]); showToast('Category created!') }
    setModal(false)
  }
  const handleDelete = (cat: any) => {
    if (cat.products > 0) { showToast('Cannot delete: move products first'); return }
    setCats(prev => prev.filter(c => c.id !== cat.id)); showToast('Deleted')
  }

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      {confirmDel && <ConfirmDialog open title={'Delete ' + confirmDel.name + '?'} description={confirmDel.products > 0 ? 'Move products first.' : 'Cannot be undone.'} onClose={() => setConfirmDel(null)} onConfirm={() => { handleDelete(confirmDel); setConfirmDel(null) }} confirmLabel="Delete" danger />}
      <PageHeader title="Categories" subtitle={cats.length + ' categories'} actions={<Btn variant="primary" onClick={openAdd}><Plus className="h-4 w-4" /> New Category</Btn>} />
      <div className="mb-5"><SearchBar value={search} onChange={setSearch} placeholder="Search categories..." className="max-w-xs" /></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(cat => (
          <div key={cat.id} className="card-base p-5 group">
            <div className="flex items-start justify-between mb-3">
              <div className="w-11 h-11 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center"><Package className="h-5 w-5 text-[var(--accent)]" /></div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] transition-colors"><Edit className="h-3.5 w-3.5" /></button>
                <button onClick={() => setConfirmDel(cat)} className="p-1.5 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <h3 className="font-semibold text-[var(--fg)] mb-1">{cat.name}</h3>
            <p className="text-xs text-[var(--fg-muted)] mb-3 leading-relaxed">{cat.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--accent)]">{cat.products} products</span>
              <StatusBadge status={cat.isActive ? 'ACTIVE' : 'INACTIVE'} />
            </div>
            <div className="mt-2 text-xs text-[var(--fg-muted)] font-mono">/{cat.slug}</div>
          </div>
        ))}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Category' : 'New Category'}>
        <div className="space-y-4">
          <AdminInput label="Name" required value={form.name} onChange={e => { setF('name', e.target.value); if (!editing) setF('slug', e.target.value.toLowerCase().replace(/[^a-z0-9]+/g,'-')) }} placeholder="e.g. Kitchen Chimneys" />
          <AdminInput label="Slug" value={form.slug} onChange={e => setF('slug', e.target.value)} />
          <AdminTextarea label="Description" value={form.description} onChange={e => setF('description', e.target.value)} rows={2} />
          <AdminInput label="Sort Order" type="number" value={String(form.sortOrder)} onChange={e => setF('sortOrder', Number(e.target.value))} />
          <Toggle checked={form.isActive} onChange={v => setF('isActive', v)} label="Active (visible to customers)" />
          <div className="flex gap-3 justify-end pt-2"><Btn variant="secondary" onClick={() => setModal(false)}>Cancel</Btn><Btn variant="primary" onClick={handleSave}>Save</Btn></div>
        </div>
      </Modal>
    </div>
  )
}