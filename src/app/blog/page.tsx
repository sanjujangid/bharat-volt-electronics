import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
export const metadata: Metadata = { title: 'Blog — Bharat Volt Electronics', description: 'Expert guides, product tips, and buying advice for premium home electronics.' }
const POSTS = [
  {slug:'ro-vs-uv', title:'RO vs UV vs UF: Which Water Purifier Do You Really Need?', excerpt:'A detailed comparison of purification technologies to help you choose the right system for your water quality and budget.', cat:'Water Purifiers', read:'8 min', date:'Apr 10, 2025'},
  // {slug:'solar-subsidy-guide', title:'Complete Guide to PM Surya Ghar Solar Subsidy 2025', excerpt:'Step-by-step guide to claiming your 30% government subsidy on solar panels — eligibility, documents, and timelines.', cat:'Solar', read:'12 min', date:'Mar 22, 2025'},
  {slug:'chimney-buying-guide', title:'How to Choose the Right Kitchen Chimney for Your Home', excerpt:'Suction power, filter types, auto-clean vs manual — everything you need to know before buying.', cat:'Kitchen', read:'6 min', date:'Mar 15, 2025'},
  {slug:'smart-home-beginners', title:'Smart Home Automation for Beginners: Where to Start', excerpt:'A practical guide to building your first smart home setup without breaking the bank.', cat:'Smart Gadgets', read:'7 min', date:'Feb 28, 2025'},
  {slug:'led-buying-guide', title:'LED Lighting Buying Guide: Lumens, Color Temperature & More', excerpt:'Stop guessing at the hardware store. Here\'s exactly what to look for when buying LED lights.', cat:'LED Lighting', read:'5 min', date:'Feb 15, 2025'},
  {slug:'water-tds-guide', title:'What is TDS in Water and Why Does It Matter?', excerpt:'Understanding Total Dissolved Solids — how to measure, ideal levels, and how RO purifiers help.', cat:'Water Purifiers', read:'5 min', date:'Jan 30, 2025'},
]
const CAT_COLORS: Record<string,string> = { 'Water Purifiers':'bg-blue-50 text-blue-700 border-blue-200', 'Solar':'bg-amber-50 text-amber-700 border-amber-200', 'Kitchen':'bg-slate-50 text-slate-700 border-slate-200', 'Smart Gadgets':'bg-violet-50 text-violet-700 border-violet-200', 'LED Lighting':'bg-emerald-50 text-emerald-700 border-emerald-200' }
export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="gradient-hero py-16">
        <div className="container text-center">
          <p className="bv-label text-[var(--accent)] mb-3">EXPERT GUIDES</p>
          <h1 className="bv-h1 text-white mb-3">The Bharat Volt Blog</h1>
          <p className="text-white/60 text-lg max-w-lg mx-auto">Buying guides, product comparisons, and expert advice to help you make smarter decisions.</p>
        </div>
      </div>
      <div className="container py-12">
        {/* Featured */}
        <div className="card-base overflow-hidden mb-10 group hover:shadow-[var(--shadow-lg)] hover:-translate-y-1 transition-all duration-250">
          <div className="grid lg:grid-cols-2">
            <div className="aspect-video lg:aspect-auto bg-[var(--surface-container-low)] flex items-center justify-center text-8xl opacity-[0.15]">
              {POSTS[1].cat==='Water Purifiers'?'💧':POSTS[1].cat==='Kitchen'?'🪭':POSTS[1].cat==='Smart Gadgets'?'⚡':'💡'}
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className={`badge border mb-3 inline-flex ${CAT_COLORS[POSTS[1].cat]}`}>{POSTS[1].cat}</span>
              <h2 className="bv-h2 text-[var(--fg)] mb-3 group-hover:text-[var(--primary)] transition-colors">{POSTS[1].title}</h2>
              <p className="text-[var(--fg-muted)] leading-relaxed mb-5">{POSTS[1].excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]"><Clock className="h-3.5 w-3.5"/>{POSTS[1].read} read · {POSTS[1].date}</div>
                <Link href={'/blog/'+POSTS[1].slug} className="text-sm font-semibold text-[var(--accent)] flex items-center gap-1 hover:underline">
                  Read More <ArrowRight className="h-4 w-4"/>
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {POSTS.filter((_,i)=>i!==1).map(post=>(
            <Link key={post.slug} href={'/blog/'+post.slug} className="card-base overflow-hidden group hover:shadow-[var(--shadow-md)] hover:-translate-y-1 transition-all duration-250 flex flex-col">
              <div className="aspect-video bg-[var(--surface-container-low)] flex items-center justify-center text-6xl opacity-[0.15]">
                {post.cat==='Water Purifiers'?'💧':post.cat==='Kitchen'?'🪭':post.cat==='Smart Gadgets'?'⚡':'💡'}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className={`badge border mb-3 inline-flex ${CAT_COLORS[post.cat]||'bg-gray-50 text-gray-700 border-gray-200'}`}>{post.cat}</span>
                <h3 className="font-bold text-base text-[var(--fg)] leading-snug mb-2 group-hover:text-[var(--primary)] transition-colors flex-1" style={{fontFamily:'Manrope,sans-serif',fontWeight:700}}>{post.title}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]"><Clock className="h-3.5 w-3.5"/>{post.read} read · {post.date}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
