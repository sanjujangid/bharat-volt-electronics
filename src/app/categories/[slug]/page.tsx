'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Heart, Zap, Star, ArrowRight, ShoppingBag, CheckCircle2, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCartStore, useWishlistStore } from '@/lib/store'

const CAT_DATA: Record<string, { name: string; desc: string; products: any[] }> = {
  chimneys: { name:'Kitchen Chimneys', desc:'Auto-clean technology, powerful suction, whisper-quiet operation', products:[
    { id:'2', name:'Faber 60cm Auto-Clean',   slug:'faber-60cm-auto-clean',  price:15999, orig:19999, rating:4.7, reviews:1856, discount:20, emoji:'🪭', badge:'Top Rated' },
    { id:'6', name:'Crompton QuietPro 90cm',  slug:'crompton-quietpro-90cm', price:21999, orig:28999, rating:4.5, reviews:612,  discount:24, emoji:'🪭', badge:'New Arrival' },
    { id:'10',name:'Faber Latakia 90cm',      slug:'faber-latakia-90cm',     price:25999, orig:32999, rating:4.6, reviews:378,  discount:21, emoji:'🪭', badge:'Gesture' },
  ]},
  ro: { name:'Water Purifiers', desc:'RO+UV+UF+Alkaline purification with mineral retention', products:[
    { id:'1', name:'KENT Supreme Alkaline RO', slug:'kent-supreme-alkaline-ro', price:18999, orig:24999, rating:4.8, reviews:2341, discount:24, emoji:'💧', badge:'Best Seller' },
    { id:'4', name:'ILIV Smart RO+UV+Copper',  slug:'iliv-smart-ro-copper',     price:12999, orig:16999, rating:4.6, reviews:987,  discount:24, emoji:'💧', badge:'Health Choice' },
    { id:'9', name:'KENT Pearl RO Purifier',   slug:'kent-pearl-ro',            price:8999,  orig:11999, rating:4.2, reviews:1890, discount:25, emoji:'💧', badge:'Value Pick' },
  ]},
//   solar: { name:'Solar Equipment', desc:'Government-subsidised solar solutions with free installation', products:[
//     { id:'3', name:'Luminous 3kW Solar System',  slug:'luminous-3kw-solar',     price:89999,  orig:119999, rating:4.9, reviews:743, discount:25, emoji:'☀️', badge:'30% Subsidy' },
//     { id:'8', name:'Havells 5kW Solar System',   slug:'havells-5kw-solar',      price:134999, orig:174999, rating:4.9, reviews:289, discount:23, emoji:'☀️', badge:'Premium' },
//     { id:'14',name:'Luminous 1kW Solar Starter', slug:'luminous-1kw-solar',     price:54999,  orig:69999,  rating:4.5, reviews:112, discount:21, emoji:'☀️', badge:'Entry Level' },
//   ]},
  gadgets: { name:'Smart Gadgets', desc:'AI-powered home automation, Alexa and Google Home compatible', products:[
    { id:'7', name:'Smart Home Automation Kit', slug:'smart-home-kit',        price:7999, orig:11999, rating:4.3, reviews:456, discount:33, emoji:'⚡', badge:'IoT Ready' },
    { id:'12',name:'Smart Video Doorbell AI',   slug:'smart-video-doorbell', price:4999, orig:7499,  rating:4.4, reviews:567, discount:33, emoji:'⚡', badge:'AI Powered' },
  ]},
  lighting: { name:'LED Lighting', desc:'BEE 5-star rated energy-efficient LED solutions', products:[
    { id:'5', name:'Smart LED Panel 24W (4-Pack)',    slug:'smart-led-panel-24w',  price:3499, orig:4999, rating:4.4, reviews:1234, discount:30, emoji:'💡', badge:'Save Energy' },
    { id:'11',name:'Syska LED Strip 5m RGB',          slug:'syska-led-strip-5m',   price:1299, orig:1999, rating:4.1, reviews:2341, discount:35, emoji:'💡', badge:'Party Mode' },
    { id:'13',name:'Havells Smart LED Bulb (4-Pack)', slug:'havells-smart-bulb',   price:1899, orig:2799, rating:4.3, reviews:892,  discount:32, emoji:'💡', badge:'Smart' },
  ]},
}

function Stars({ r }: { r: number }) {
  return <div className="flex gap-0.5">{[1,2,3,4,5].map(s=><Star key={s} className={cn('h-3 w-3',s<=Math.round(r)?'fill-[var(--accent)] text-[var(--accent)]':'text-[var(--outline-variant)]')}/>)}</div>
}

export default function CategorySlugPage() {
  const { slug } = useParams<{slug:string}>()
  const data = CAT_DATA[slug]
  const addItem = useCartStore(s => s.addItem)
  const { toggle, isInWishlist } = useWishlistStore()
  const [added, setAdded] = useState<string|null>(null)

  if (!data) return (
    <div className="min-h-[60vh] flex items-center justify-center text-center px-4">
      <div>
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="bv-h2 text-[var(--fg)] mb-4">Category Not Found</h1>
        <Link href="/categories" className="btn-primary rounded-lg px-6 py-3 text-sm">Browse All Categories</Link>
      </div>
    </div>
  )

  const doCart = (p: any, e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    addItem({ id:p.id, name:p.name, slug:p.slug, price:p.price, image:'', category:data.name })
    setAdded(p.id); setTimeout(()=>setAdded(null), 2000)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="bg-[var(--surface-container-low)] border-b border-[var(--border)]">
        <div className="container py-10">
          <nav className="text-xs text-[var(--fg-subtle)] mb-3 flex gap-1.5">
            <Link href="/" className="hover:text-[var(--fg)] transition-colors">Home</Link><span>/</span>
            <Link href="/categories" className="hover:text-[var(--fg)] transition-colors">Categories</Link><span>/</span>
            <span className="text-[var(--fg)] font-medium">{data.name}</span>
          </nav>
          <div className="flex items-start gap-4">
            <div className="accent-bar h-12 mt-1" />
            <div>
              <p className="bv-label text-[var(--accent)] mb-1.5">CATEGORY</p>
              <h1 className="bv-h2 text-[var(--fg)]">{data.name}</h1>
              <p className="text-[var(--fg-muted)] mt-1 text-sm">{data.desc}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.products.map(p => (
            <article key={p.id} className="card-product group flex flex-col">
              <div className="relative aspect-[4/3] bg-[var(--surface-container-low)] flex items-center justify-center overflow-hidden">
                <span className="text-7xl opacity-[0.15] select-none group-hover:scale-110 transition-transform duration-300">{p.emoji}</span>
                <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none">
                  {p.badge && <span className="badge badge-navy">{p.badge}</span>}
                  <button onClick={e=>{e.preventDefault();toggle({id:p.id,name:p.name,slug:p.slug,price:p.price,image:'',category:data.name})}}
                    className={cn('w-8 h-8 rounded-lg flex items-center justify-center shadow-sm border pointer-events-auto transition-all',isInWishlist(p.id)?'bg-red-50 border-red-200 text-red-500':'bg-white/90 border-[var(--border)] text-[var(--fg-muted)] opacity-0 group-hover:opacity-100')}>
                    <Heart className={cn('h-3.5 w-3.5',isInWishlist(p.id)&&'fill-current')} />
                  </button>
                </div>
                <span className="absolute bottom-3 left-3 badge badge-sale">-{p.discount}%</span>
                <Link href={'/products/'+p.slug} className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/95 text-xs font-semibold text-[var(--fg)] hover:text-[var(--primary)] border border-[var(--border)]">
                  <Eye className="h-3.5 w-3.5" /> View Details
                </Link>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <Link href={'/products/'+p.slug}>
                  <h3 className="font-semibold text-sm text-[var(--fg)] hover:text-[var(--primary)] transition-colors line-clamp-2 leading-snug mb-2"
                    style={{fontFamily:'Manrope,sans-serif',fontWeight:600}}>{p.name}</h3>
                </Link>
                <div className="flex items-center gap-1.5 mb-3">
                  <Stars r={p.rating} />
                  <span className="text-[0.68rem] text-[var(--fg-subtle)]">{p.rating} ({p.reviews.toLocaleString('en-IN')})</span>
                </div>
                <div className="mt-auto space-y-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-xl text-[var(--fg)]" style={{fontFamily:'Manrope,sans-serif',fontWeight:800}}>
                      {'₹'}{p.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[var(--fg-subtle)] line-through">{'₹'}{p.orig.toLocaleString('en-IN')}</span>
                  </div>
                  <Link href={'/enquiry?product='+encodeURIComponent(p.name)+'&price='+p.price+'&slug='+p.slug}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[var(--accent)] text-white font-semibold text-xs hover:bg-[#b8913f] transition-all"
                    style={{letterSpacing:'0.02em',boxShadow:'0 2px 12px rgba(197,160,89,0.28)'}}>
                    <Zap className="h-3.5 w-3.5" /> Get This Product
                  </Link>
                  <button onClick={e=>doCart(p,e)}
                    className={cn('w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-semibold text-xs border transition-all',
                      added===p.id?'bg-emerald-600 text-white border-emerald-600':'bg-transparent text-[var(--fg)] border-[var(--border-2)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)]')}>
                    {added===p.id?<><CheckCircle2 className="h-3.5 w-3.5"/>Added!</>:<><ShoppingBag className="h-3.5 w-3.5"/>Add to Cart</>}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
