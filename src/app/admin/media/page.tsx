'use client'
import { useState } from 'react'
import { Upload, Search, Trash2, Copy, Check, Image, Grid3X3, List } from 'lucide-react'
import { PageHeader, SearchBar, Btn, AdminSelect, Toast } from '../_components/ui'

const MOCK_IMAGES = [
  { id:'1', name:'chimney.jpg', path:'/images/products/chimney.jpg', size:'25 KB', type:'image/jpeg', uploaded:'Apr 9 2025', category:'products' },
  { id:'2', name:'water-purifier.jpg', path:'/images/products/water-purifier.jpg', size:'8 KB', type:'image/jpeg', uploaded:'Apr 9 2025', category:'products' },
  { id:'3', name:'solar-panel.jpg', path:'/images/products/solar-panel.jpg', size:'30 KB', type:'image/jpeg', uploaded:'Apr 9 2025', category:'products' },
  { id:'4', name:'smart-gadget.jpg', path:'/images/products/smart-gadget.jpg', size:'16 KB', type:'image/jpeg', uploaded:'Apr 9 2025', category:'products' },
  { id:'5', name:'led-light.jpg', path:'/images/products/led-light.jpg', size:'8 KB', type:'image/jpeg', uploaded:'Apr 9 2025', category:'products' },
]

export default function MediaLibrary() {
  const [images, setImages] = useState(MOCK_IMAGES)
  const [search, setSearch] = useState('')
  const [view, setView] = useState<'grid'|'list'>('grid')
  const [copied, setCopied] = useState('')
  const [toast, setToast] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const filtered = images.filter(img => !search || img.name.toLowerCase().includes(search.toLowerCase()))

  const copyPath = (path: string) => {
    navigator.clipboard.writeText(path).catch(()=>{})
    setCopied(path); setTimeout(()=>setCopied(''), 2000)
    showToast('Path copied to clipboard!')
  }

  const toggleSelect = (id: string) => {
    setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }

  const deleteSelected = () => {
    setImages(prev => prev.filter(img => !selected.has(img.id)))
    setSelected(new Set())
    showToast('Selected images deleted')
  }

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      <PageHeader title="Media Library" subtitle={images.length + ' files'}
        actions={
          <>
            {selected.size > 0 && <Btn variant="danger" size="sm" onClick={deleteSelected}><Trash2 className="h-4 w-4" /> Delete ({selected.size})</Btn>}
            <label className="cursor-pointer">
              <input type="file" accept="image/*" className="hidden" multiple onChange={e => showToast('Upload in progress... (connect to storage API)')} />
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:bg-[var(--primary-light)] transition-colors shadow-[var(--shadow-md)]">
                <Upload className="h-4 w-4" /> Upload Images
              </span>
            </label>
          </>
        }
      />

      <div className="flex gap-3 mb-5 flex-wrap">
        <SearchBar value={search} onChange={setSearch} placeholder="Search files..." className="flex-1 min-w-[200px]" />
        <div className="flex border border-[var(--border)] rounded-xl overflow-hidden">
          <button onClick={() => setView('grid')} className={'p-2.5 transition-colors ' + (view==='grid' ? 'bg-[var(--primary)] text-white' : 'text-[var(--fg-muted)] hover:bg-[var(--surface-container-low)]')}><Grid3X3 className="h-4 w-4" /></button>
          <button onClick={() => setView('list')} className={'p-2.5 transition-colors ' + (view==='list' ? 'bg-[var(--primary)] text-white' : 'text-[var(--fg-muted)] hover:bg-[var(--surface-container-low)]')}><List className="h-4 w-4" /></button>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map(img => (
            <div key={img.id} onClick={() => toggleSelect(img.id)}
              className={'group relative rounded-xl border-2 overflow-hidden cursor-pointer transition-all ' + (selected.has(img.id) ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/20' : 'border-[var(--border)] hover:border-[var(--border-2)]')}>
              <div className="aspect-square bg-[var(--surface-container-low)] flex items-center justify-center">
                <img src={img.path} alt={img.name} className="w-full h-full object-cover" onError={e => { (e.target as any).style.display='none' }} />
                <Image className="h-8 w-8 text-[var(--border-2)] absolute" />
              </div>
              <div className="p-2 bg-[var(--surface)]">
                <div className="text-xs font-medium text-[var(--fg)] truncate">{img.name}</div>
                <div className="text-[0.65rem] text-[var(--fg-muted)]">{img.size}</div>
              </div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <button onClick={e => { e.stopPropagation(); copyPath(img.path) }} className="w-7 h-7 rounded-lg bg-white/90 flex items-center justify-center shadow text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">
                  {copied === img.path ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <button onClick={e => { e.stopPropagation(); setImages(prev => prev.filter(i => i.id!==img.id)); showToast('Image deleted') }} className="w-7 h-7 rounded-lg bg-white/90 flex items-center justify-center shadow text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(img => (
            <div key={img.id} className="flex items-center gap-4 p-3 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-container-low)] transition-colors">
              <div className="w-12 h-12 rounded-lg bg-[var(--surface-container-low)] flex items-center justify-center overflow-hidden shrink-0">
                <img src={img.path} alt="" className="w-full h-full object-cover" onError={e => { (e.target as any).style.display='none' }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-[var(--fg)]">{img.name}</div>
                <div className="text-xs text-[var(--fg-muted)] font-mono">{img.path}</div>
              </div>
              <div className="text-xs text-[var(--fg-muted)] shrink-0">{img.size}</div>
              <div className="text-xs text-[var(--fg-muted)] shrink-0">{img.uploaded}</div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => copyPath(img.path)} className="p-1.5 rounded-lg hover:bg-[var(--surface-container-low)] text-[var(--fg-muted)] transition-colors">
                  {copied === img.path ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <button onClick={() => { setImages(prev => prev.filter(i => i.id!==img.id)); showToast('Deleted') }} className="p-1.5 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}