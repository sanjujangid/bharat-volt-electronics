import Link from 'next/link'
import { Home, Package, BarChart3 } from 'lucide-react'
const QUICK = [
  {label:'Kitchen Chimneys',href:'/categories/chimneys',emoji:'🪭'},
  {label:'Water Purifiers', href:'/categories/ro',      emoji:'💧'},
  // {label:'Solar Equipment', href:'/categories/solar',   emoji:'☀️'},
  {label:'Smart Gadgets',   href:'/categories/gadgets', emoji:'⚡'},
]
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center px-4">
      <div className="container max-w-xl text-center py-20">
        <div className="font-bold leading-none text-[var(--border-2)] select-none mb-4"
          style={{fontFamily:'Manrope,sans-serif',fontWeight:900,fontSize:'clamp(6rem,18vw,11rem)',letterSpacing:'-0.04em'}}>
          404
        </div>
        <div className="w-10 h-0.5 bg-[var(--accent)] rounded-full mx-auto mb-6"/>
        <h1 className="bv-h2 text-[var(--fg)] mb-3">Page Not Found</h1>
        <p className="text-[var(--fg-muted)] text-[0.9375rem] leading-relaxed mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="grid grid-cols-2 gap-3 mb-8 max-w-sm mx-auto">
          {QUICK.map(q=>(
            <Link key={q.href} href={q.href}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--surface-container-low)] transition-all group text-left">
              <span className="text-xl">{q.emoji}</span>
              <span className="text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--primary)] transition-colors" style={{fontFamily:'Manrope,sans-serif',fontWeight:600}}>{q.label}</span>
            </Link>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary rounded-lg px-6 py-3 text-sm inline-flex items-center gap-2">
            <Home className="h-4 w-4"/>Back to Home
          </Link>
          <Link href="/products" className="btn-outline rounded-lg px-6 py-3 text-sm inline-flex items-center gap-2">
            <Package className="h-4 w-4"/>Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}
