'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Star, Truck, Shield, RotateCcw, CheckCircle2, Zap, Award, Phone, BarChart3, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/lib/store'
import { WhatsAppCTA } from '@/components/whatsapp/widget'

import { AERIXA_PRODUCTS as PRODUCTS_LIST } from '@/lib/data'

const PRODUCTS = PRODUCTS_LIST.reduce((acc, p) => ({ ...acc, [p.slug]: p }), {} as Record<string, any>)

const TRUST = [
  {icon:Truck,  label:'Free delivery & installation', sub:'Pan-India'},
  {icon:Shield, label:'Verified warranty',             sub:'Manufacturer backed'},
  {icon:RotateCcw,label:'Easy returns',               sub:'10-day policy'},
  {icon:Award,  label:'100% genuine',                  sub:'Authorized dealer'},
]

function Stars({ r, size='sm' }: { r: number; size?: 'sm'|'lg' }) {
  const cls = size==='lg' ? 'h-5 w-5' : 'h-3.5 w-3.5'
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => <Star key={s} className={cn(cls, s<=Math.round(r)?'fill-[var(--accent)] text-[var(--accent)]':'text-[var(--outline-variant)]')} />)}
    </div>
  )
}

export default function ProductDetailPage() {
  const { slug } = useParams<{slug:string}>()
  const product = PRODUCTS[slug]
  const addItem = useCartStore(s => s.addItem)
  const [tab, setTab] = useState<'desc'|'specs'|'reviews'>('desc')
  const [cartAdded, setCartAdded] = useState(false)

  if (!product) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-5xl mb-4">🔍</div>
      <h1 className="bv-h2 text-[var(--fg)] mb-3">Product Not Found</h1>
      <Link href="/products" className="btn-primary rounded-lg px-6 py-3 text-sm">Browse All Products</Link>
    </div>
  )

  const handleCart = () => {
    addItem({ id: product.id || Math.floor(Math.random() * 1000000), name: product.name, slug, price: product.price, image: '', category: product.cat })
    setCartAdded(true); setTimeout(() => setCartAdded(false), 2500)
  }

  const waText = 'Hi! I am interested in the '+product.name+' (Rs '+product.price.toLocaleString('en-IN')+').'

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Breadcrumb */}
      <div className="bg-[var(--surface-container-low)] border-b border-[var(--border)]">
        <div className="container py-3">
          <nav className="text-xs text-[var(--fg-subtle)] flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:text-[var(--fg)] transition-colors">Home</Link><span>/</span>
            <Link href="/products" className="hover:text-[var(--fg)] transition-colors">Products</Link><span>/</span>
            <Link href={'/categories/'+product.catSlug} className="hover:text-[var(--fg)] transition-colors">{product.cat}</Link><span>/</span>
            <span className="text-[var(--fg)] font-medium truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid lg:grid-cols-2 gap-14 mb-16">
          {/* Image */}
          <div>
            <div className="aspect-square bg-[var(--surface-container-low)] rounded-2xl flex items-center justify-center text-[8rem] border border-[var(--border)] overflow-hidden">
              <span className="opacity-[0.18] select-none">{product.emoji}</span>
            </div>
            <Link href="/compare"
              className="mt-3 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[var(--border)] text-sm text-[var(--fg-muted)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all">
              <BarChart3 className="h-4 w-4" /> Compare with similar products
            </Link>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5">
            {/* Badge + category */}
            <div className="flex items-center gap-2 flex-wrap">
              {product.badge && <span className="badge badge-navy">{product.badge}</span>}
              <Link href={'/categories/'+product.catSlug} className="bv-label text-[var(--accent)] hover:underline">{product.cat}</Link>
            </div>

            {/* Title */}
            <h1 className="bv-h2 text-[var(--fg)] leading-tight">{product.name}</h1>

            {/* Brand + rating */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-sm text-[var(--fg-muted)]">by <span className="text-[var(--fg)] font-semibold">{product.brand}</span></span>
              <div className="flex items-center gap-1.5">
                <Stars r={product.rating} />
                <span className="text-sm font-bold text-[var(--fg)]">{product.rating}</span>
                <span className="text-xs text-[var(--fg-subtle)]">({product.reviews.toLocaleString('en-IN')} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-bold text-4xl text-[var(--fg)]" style={{fontFamily:'Manrope,sans-serif',fontWeight:800}}>
                &#x20B9;{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-base text-[var(--fg-subtle)] line-through">&#x20B9;{product.orig.toLocaleString('en-IN')}</span>
              <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">{product.discount}% off</span>
            </div>

            {/* Description */}
            <p className="text-[var(--fg-muted)] text-lg leading-relaxed">{product.desc}</p>

            {/* Top 4 features */}
            <div className="grid grid-cols-2 gap-2">
              {product.features.slice(0,4).map((f: string) => (
                <div key={f} className="flex items-center gap-2 text-sm text-[var(--fg)]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            {/* Warranty */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[rgba(197,160,89,0.10)] border border-[rgba(197,160,89,0.25)]">
              <Award className="h-5 w-5 text-[var(--accent)] shrink-0" />
              <span className="text-sm font-semibold text-[var(--fg)]">Warranty: {product.warranty}</span>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <Link href={'/enquiry?product='+encodeURIComponent(product.name)+'&price='+product.price+'&slug='+slug}
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-lg bg-[var(--accent)] text-white font-bold text-sm hover:bg-[#b8913f] transition-all"
                style={{letterSpacing:'0.02em',boxShadow:'0 4px 20px rgba(197,160,89,0.35)'}}>
                <Zap className="h-5 w-5" /> Get This Product — Lightning Fast
              </Link>
              <WhatsAppCTA text={waText} label="Ask us on WhatsApp before buying" className="w-full rounded-lg py-3.5 text-sm" />
              <button onClick={handleCart}
                className={cn('w-full flex items-center justify-center gap-2 py-3.5 rounded-lg font-semibold text-sm border transition-all',
                  cartAdded ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-transparent text-[var(--fg)] border-[var(--border-2)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)]')}
                style={{letterSpacing:'0.02em'}}>
                {cartAdded ? <><CheckCircle2 className="h-4 w-4" /> Added to Cart!</> : 'Add to Cart'}
              </button>
              <a href="tel:1800XXXXXXX"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-[var(--border)] text-sm font-medium text-[var(--fg-muted)] hover:border-[var(--border-2)] hover:text-[var(--fg)] transition-all">
                <Phone className="h-4 w-4" /> Call 1800-XXX-XXXX (Toll Free)
              </a>
            </div>

            {/* How it works mini */}
            <div className="bg-[var(--surface-container-low)] rounded-xl p-4">
              <p className="bv-label text-[var(--fg-subtle)] mb-3">HOW ORDERING WORKS</p>
              <div className="space-y-2.5">
                {['Click "Get This Product" — takes 30 seconds','We call or WhatsApp you within 2 hours','Confirm delivery slot & pay (UPI / Card / COD)','Expert installation at your doorstep'].map((s,i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-[var(--fg-muted)]">
                    <span className="w-5 h-5 rounded-full bg-[var(--primary)] text-[var(--accent)] flex items-center justify-center text-[0.6rem] font-black shrink-0">{i+1}</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {TRUST.map(t => (
            <div key={t.label} className="card-base p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--primary)] flex items-center justify-center shrink-0">
                <t.icon className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--fg)]" style={{fontFamily:'Manrope,sans-serif',fontWeight:600}}>{t.label}</p>
                <p className="text-xs text-[var(--fg-subtle)]">{t.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="card-base overflow-hidden mb-14">
          <div className="flex border-b border-[var(--border)]">
            {(['desc','specs','reviews'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={cn('px-6 py-4 text-sm font-semibold border-b-2 -mb-px transition-all capitalize',
                  tab===t ? 'border-[var(--accent)] text-[var(--primary)]' : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]')}>
                {t==='desc'?'Description':t==='specs'?'Specifications':'Reviews'}
              </button>
            ))}
          </div>
          <div className="p-6">
            {tab === 'desc' && (
              <div className="space-y-5">
                <p className="text-[var(--fg-muted)] leading-relaxed text-[0.9375rem]">{product.longDesc}</p>
                <div>
                  <h3 className="font-bold text-base text-[var(--fg)] mb-3" style={{fontFamily:'Manrope,sans-serif'}}>All Features</h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {product.features.map((f: string) => (
                      <div key={f} className="flex items-center gap-2.5 text-sm text-[var(--fg-muted)]">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />{f}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {tab === 'specs' && (
              <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-[var(--border)]">
                    {product.specs.map((s: any, i: number) => (
                      <tr key={s.l} className={i%2===0?'bg-[var(--card-bg)]':'bg-[var(--surface-container-low)]'}>
                        <td className="px-4 py-3 font-medium text-[var(--fg-muted)] w-2/5">{s.l}</td>
                        <td className="px-4 py-3 font-semibold text-[var(--fg)]">{s.v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {tab === 'reviews' && (
              <div className="space-y-5">
                <div className="flex items-center gap-8 pb-5 border-b border-[var(--border)]">
                  <div className="text-center">
                    <div className="font-bold text-5xl text-[var(--fg)]" style={{fontFamily:'Manrope,sans-serif',fontWeight:800}}>{product.rating}</div>
                    <Stars r={product.rating} size="lg" />
                    <p className="text-xs text-[var(--fg-subtle)] mt-1">{product.reviews.toLocaleString('en-IN')} ratings</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5,4,3,2,1].map(n => (
                      <div key={n} className="flex items-center gap-2">
                        <span className="text-xs w-3 text-[var(--fg-muted)]">{n}</span>
                        <Star className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]" />
                        <div className="flex-1 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
                          <div className="h-full bg-[var(--accent)] rounded-full" style={{width:n===5?'72%':n===4?'18%':n===3?'6%':n===2?'2%':'2%'}} />
                        </div>
                        <span className="text-xs text-[var(--fg-subtle)] w-8">{n===5?'72%':n===4?'18%':n===3?'6%':n===2?'2%':'2%'}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center pt-2">
                  <p className="text-sm text-[var(--fg-muted)] mb-3">Bought this product? Share your experience.</p>
                  <WhatsAppCTA text={'Hi! I would like to share a review for the '+product.name+' I purchased from Bharat Volt.'} label="Send review via WhatsApp" className="rounded-lg text-sm py-2.5 mx-auto" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="gradient-hero rounded-2xl p-8 text-center">
          <h2 className="bv-h2 text-white mb-2">
            Ready to get <span style={{color:'var(--accent)'}}>{product.name.split(' ').slice(0,2).join(' ')}</span>?
          </h2>
          <p className="text-white/60 text-sm mb-6">No account needed. Order in 60 seconds. We handle the rest.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href={'/enquiry?product='+encodeURIComponent(product.name)+'&price='+product.price+'&slug='+slug}
              className="btn-gold rounded-lg px-8 py-3.5 text-sm inline-flex items-center gap-2">
              <Zap className="h-4 w-4" /> Get This Product
            </Link>
            <WhatsAppCTA text={waText} label="Chat first" className="rounded-lg px-8 py-3.5 text-sm" />
          </div>
        </div>
      </div>
    </div>
  )
}
