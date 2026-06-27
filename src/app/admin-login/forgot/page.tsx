'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Shield, ArrowLeft, Mail } from 'lucide-react'
import Logo from '@/components/layout/logo'
import { cn } from '@/lib/utils'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call to send reset email
    await new Promise(r => setTimeout(r, 1000))
    setSuccess(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-5 pointer-events-none" />

      <div className="relative w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <Logo size="md" />
        </div>

        <div className="card-base p-8">
          <div className="text-center mb-7">
            <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] flex items-center justify-center mx-auto mb-4">
              <Shield className="h-6 w-6 text-[var(--accent)]" />
            </div>
            <h1 className="font-display text-xl font-bold text-[var(--fg)]">Reset Password</h1>
            <p className="text-sm text-[var(--fg-muted)] mt-1">
              {success ? 'Check your email for reset instructions.' : 'Enter your admin email address.'}
            </p>
          </div>

          {success ? (
            <div className="bg-emerald-50 text-emerald-700 p-4 rounded-xl text-sm border border-emerald-200 text-center mb-6">
              A password reset link has been sent to <strong>{email}</strong> if it exists in our system.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[var(--fg)] mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="admin@bharatvolt.com"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--primary)]/15 transition-all"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading || !email}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[var(--primary)] text-white font-bold text-sm shadow-[var(--shadow-navy)] hover:bg-[#0d1c32] disabled:opacity-60 transition-all mt-6">
                {loading
                  ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending…</>
                  : 'Send Reset Link'}
              </button>
            </form>
          )}
          
          <div className="mt-6 text-center">
            <Link href="/admin-login" className="inline-flex items-center gap-1.5 text-xs text-[var(--accent)] hover:underline font-medium">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
