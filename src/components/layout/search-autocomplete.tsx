'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, Loader2 } from 'lucide-react'
import { AERIXA_PRODUCTS } from '@/lib/data'
import { useOnClickOutside } from '@/hooks/use-on-click-outside'
import { debounce } from '@/lib/utils'

export function SearchAutocomplete() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof AERIXA_PRODUCTS>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)

  useOnClickOutside(ref, () => setIsOpen(false))

  const handleSearch = debounce((q: string) => {
    if (!q.trim()) {
      setResults([])
      setIsOpen(false)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    
    // Simulate API delay for realism
    setTimeout(() => {
      const lowerQ = q.toLowerCase()
      const filtered = AERIXA_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(lowerQ) || 
        p.desc.toLowerCase().includes(lowerQ) ||
        p.catLabel.toLowerCase().includes(lowerQ) ||
        (p.brand && p.brand.toLowerCase().includes(lowerQ))
      ).slice(0, 5) // top 5 results
      
      setResults(filtered)
      setIsOpen(true)
      setIsLoading(false)
    }, 300)
  }, 300)

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value
    setQuery(v)
    handleSearch(v)
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setIsOpen(false)
      router.push(`/products?q=${encodeURIComponent(query)}`)
    }
  }

  return (
    <div ref={ref} className="relative w-full z-50">
      <form onSubmit={onSubmit} className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
        <input
          name="q"
          type="search"
          value={query}
          onChange={onChange}
          onFocus={() => { if (query.trim()) setIsOpen(true) }}
          placeholder="Search products, brands…"
          className="w-full !pl-10 pr-10 py-2 text-sm bv-input"
          style={{ borderRadius: '8px' }}
          autoComplete="off"
        />
        {isLoading && (
          <Loader2 className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-[var(--accent)]" />
        )}
      </form>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--popover-bg)] border border-[var(--border)] rounded-xl shadow-[var(--shadow-lg)] overflow-hidden animate-fadeIn">
          <ul className="py-2">
            {results.map(p => (
              <li key={p.id}>
                <Link href={`/products/${p.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-[var(--surface-container)] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--surface-container-low)] flex items-center justify-center shrink-0 border border-[var(--border-2)] text-xl">
                    {p.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--fg)] truncate">{p.name}</p>
                    <p className="text-xs text-[var(--fg-subtle)]">{p.catLabel}</p>
                  </div>
                  <div className="text-sm font-bold text-[var(--accent)] shrink-0">
                    ₹{p.price.toLocaleString('en-IN')}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-[var(--border)] p-2">
            <button
              onClick={onSubmit}
              className="w-full text-center py-2 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--surface-container)] rounded-lg transition-colors"
            >
              View all results for "{query}"
            </button>
          </div>
        </div>
      )}

      {isOpen && query.trim() && !isLoading && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--popover-bg)] border border-[var(--border)] rounded-xl shadow-[var(--shadow-lg)] p-4 text-center animate-fadeIn">
          <p className="text-sm text-[var(--fg-muted)]">No products found matching "{query}"</p>
        </div>
      )}
    </div>
  )
}
