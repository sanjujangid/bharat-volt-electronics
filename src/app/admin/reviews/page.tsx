'use client'
import { useState } from 'react'
import { Check, X, Star, Trash2 } from 'lucide-react'
import { PageHeader, SearchBar, StatusBadge, AdminSelect, Pagination, Tabs, Btn, Toast, ConfirmDialog } from '../_components/ui'

const INIT_REVIEWS = [
  { id:'1', product:'KENT Supreme RO', reviewer:'Rahul K.', email:'rahul@ex.com', rating:5, title:'Excellent water quality!', body:'TDS dropped from 340 to 22. The family loves it. Installation done in under an hour.', isApproved:true, isVerified:true, date:'Mar 2025', helpful:12 },
  { id:'2', product:'Faber 60cm Chimney', reviewer:'Priya M.', email:'priya@ex.com', rating:5, title:'Best chimney I have owned', body:'The auto-clean function works perfectly. My kitchen stays smoke-free.', isApproved:true, isVerified:true, date:'Mar 2025', helpful:8 },
  { id:'3', product:'Luminous 3kW Solar', reviewer:'Anil G.', email:'anil@ex.com', rating:5, title:'Electricity bill down 85%!', body:'The 30% government subsidy was handled entirely by Bharat Volt. First month savings visible.', isApproved:false, isVerified:true, date:'Apr 2025', helpful:0 },
  { id:'4', product:'Smart Home Kit', reviewer:'Sunita R.', email:'sunita@ex.com', rating:4, title:'Great starter kit', body:'Setup took 30 minutes and the app is intuitive.', isApproved:false, isVerified:false, date:'Apr 2025', helpful:0 },
  { id:'5', product:'LED Panel 24W', reviewer:'Vikram S.', email:'vikram@ex.com', rating:3, title:'Good but delivery was slow', body:'Product is good. Energy savings are real. But delivery took 8 days instead of 5.', isApproved:false, isVerified:true, date:'Apr 2025', helpful:0 },
]

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(INIT_REVIEWS)
  const [search, setSearch] = useState('')
  const [ratingF, setRatingF] = useState('')
  const [activeTab, setActiveTab] = useState('pending')
  const [page, setPage] = useState(1)
  const [toast, setToast] = useState('')
  const [confirmDel, setConfirmDel] = useState<any>(null)
  const LIMIT = 10

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(''), 3000) }
  const approve = (id: string) => { setReviews(prev => prev.map(r => r.id===id ? { ...r, isApproved:true } : r)); showToast('Review approved') }
  const reject = (id: string) => { setReviews(prev => prev.map(r => r.id===id ? { ...r, isApproved:false } : r)); showToast('Review rejected') }
  const deleteReview = (id: string) => { setReviews(prev => prev.filter(r => r.id!==id)); showToast('Review deleted') }

  const filtered = reviews
    .filter(r => activeTab === 'pending' ? !r.isApproved : r.isApproved)
    .filter(r => !search || r.product.toLowerCase().includes(search.toLowerCase()) || r.reviewer.toLowerCase().includes(search.toLowerCase()))
    .filter(r => !ratingF || r.rating === Number(ratingF))

  const paginated = filtered.slice((page-1)*LIMIT, page*LIMIT)
  const pages = Math.ceil(filtered.length / LIMIT)

  return (
    <div>
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
      {confirmDel && <ConfirmDialog open title="Delete review?" description="This cannot be undone." onClose={() => setConfirmDel(null)} onConfirm={() => { deleteReview(confirmDel.id); setConfirmDel(null) }} confirmLabel="Delete" danger />}
      <PageHeader title="Reviews" subtitle="Moderate customer reviews" />
      <Tabs
        tabs={[
          { id:'pending', label:'Pending Approval', count: reviews.filter(r=>!r.isApproved).length },
          { id:'approved', label:'Approved', count: reviews.filter(r=>r.isApproved).length },
        ]}
        active={activeTab} onChange={v => { setActiveTab(v); setPage(1) }}
      />
      <div className="flex flex-wrap gap-3 mb-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by product or reviewer..." className="flex-1 min-w-[200px]" />
        <AdminSelect value={ratingF} onChange={setRatingF} options={[1,2,3,4,5].map(n=>({value:String(n),label:String(n)+' Stars'}))} placeholder="All Ratings" />
      </div>
      <div className="space-y-4">
        {paginated.map(r => (
          <div key={r.id} className="card-base p-5">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
                  {r.reviewer.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[var(--fg)]">{r.reviewer}</span>
                    {r.isVerified && <span className="text-[0.6rem] bg-green-50 text-green-700 border border-green-200 px-1.5 py-0.5 rounded-full font-bold">Verified</span>}
                  </div>
                  <div className="text-xs text-[var(--fg-muted)]">{r.email} · {r.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!r.isApproved && <Btn variant="secondary" size="sm" onClick={() => approve(r.id)}><Check className="h-3.5 w-3.5" /> Approve</Btn>}
                {r.isApproved && <Btn variant="secondary" size="sm" onClick={() => reject(r.id)}><X className="h-3.5 w-3.5" /> Reject</Btn>}
                <button onClick={() => setConfirmDel(r)} className="p-1.5 rounded-lg hover:bg-red-50 text-[var(--fg-muted)] hover:text-red-500 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div className="flex gap-0.5 mb-2">{[1,2,3,4,5].map(s=><Star key={s} className={'h-3.5 w-3.5 ' + (s<=r.rating?'fill-amber-400 text-amber-400':'text-[var(--border)]')} />)}</div>
            <div className="badge-gold mb-2 text-[0.65rem]">{r.product}</div>
            {r.title && <div className="font-semibold text-sm text-[var(--fg)] mb-1">{r.title}</div>}
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{r.body}</p>
          </div>
        ))}
        {paginated.length === 0 && (
          <div className="text-center py-12 text-[var(--fg-muted)]">No reviews in this tab.</div>
        )}
      </div>
      <Pagination page={page} pages={pages} total={filtered.length} limit={LIMIT} onChange={setPage} />
    </div>
  )
}