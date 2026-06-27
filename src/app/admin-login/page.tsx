'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Eye, EyeOff, Zap, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'
import Logo from '@/components/layout/logo'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail]     = useState('')
  const [pwd, setPwd]         = useState('')
  const [show, setShow]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pwd }),
      })

      if (res.ok) {
        router.push('/admin')
      } else {
        const data = await res.json()
        setError(data.error || 'Incorrect email or password.')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-5 pointer-events-none" />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Logo size="md" />
        </div>

        <div className="card-base p-8">
          {/* Header */}
          <div className="text-center mb-7">
            <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] flex items-center justify-center mx-auto mb-4">
              <Shield className="h-6 w-6 text-[var(--accent)]" />
            </div>
            <h1 className="font-display text-xl font-bold text-[var(--fg)]">Admin Access</h1>
            <p className="text-sm text-[var(--fg-muted)] mt-1">Bharat Volt control panel</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[var(--fg)] mb-1.5">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@bharatvolt.com"
                  required
                  className={cn(
                    'w-full px-4 py-3 rounded-xl border bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none transition-all',
                    error ? 'border-red-400 focus:border-red-500' : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15'
                  )}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold text-[var(--fg)]">Password</label>
                <a href="/admin-login/forgot" className="text-xs text-[var(--accent)] hover:underline font-medium">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
                <input
                  type={show ? 'text' : 'password'}
                  value={pwd}
                  onChange={e => setPwd(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  className={cn(
                    'w-full pl-10 pr-10 py-3 rounded-xl border bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none transition-all',
                    error ? 'border-red-400 focus:border-red-500' : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15'
                  )}
                />
                <button type="button" onClick={() => setShow(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--fg-subtle)] hover:text-[var(--fg)] transition-colors">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
            </div>

            <button type="submit" disabled={loading || !pwd || !email}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[var(--primary)] text-white font-bold text-sm shadow-[var(--shadow-navy)] hover:bg-[#0d1c32] disabled:opacity-60 transition-all mt-6">
              {loading
                ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Verifying…</>
                : <><Shield className="h-4 w-4" /> Enter Admin Panel</>}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[var(--border)] text-center">
            <p className="text-xs text-[var(--fg-subtle)] font-medium mb-1">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-2 text-left">
              <div>
                <p className="text-xs font-semibold text-[var(--fg)]">Super Admin (Sanjay)</p>
                <p className="text-[10px] text-[var(--fg-muted)]"><code className="bg-[var(--surface-container-low)] px-1 rounded">sanjay@bharatvolt.com</code></p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--fg)]">Admin (Mukesh)</p>
                <p className="text-[10px] text-[var(--fg-muted)]"><code className="bg-[var(--surface-container-low)] px-1 rounded">mukesh@bharatvolt.com</code></p>
              </div>
            </div>
            <p className="text-xs text-[var(--fg-muted)] mt-2">Password for both: <code className="bg-[var(--surface-container-low)] px-1 py-0.5 rounded font-mono">Admin@BV2025!</code></p>
          </div>
        </div>

        <p className="text-center text-xs text-[var(--fg-subtle)] mt-4">
          Not an admin? <a href="/" className="text-[var(--accent)] hover:underline">Back to store</a>
        </p>
      </div>
    </div>
  )
}
