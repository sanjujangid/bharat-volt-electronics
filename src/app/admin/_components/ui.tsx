'use client'

import { cn } from '@/lib/utils'
import { ArrowUpRight, ArrowDownRight, Search, ChevronLeft, ChevronRight, AlertCircle, X, Check, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { ReactNode, useState, useEffect } from 'react'

/* ── Stat Card ─────────────────────────────── */
export function StatCard({ title, value, sub, trend, trendValue, icon: Icon, sparkData, onClick }: {
  title: string; value: string; sub?: string
  trend?: 'up'|'down'|'neutral'; trendValue?: string
  icon: React.ElementType; sparkData?: number[]; onClick?: () => void
}) {
  return (
    <div onClick={onClick}
      className={cn('card-base p-5 flex flex-col gap-3', onClick && 'cursor-pointer hover:shadow-[var(--shadow-md)]')}>
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-lg bg-[var(--primary)] flex items-center justify-center">
          <Icon className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
        </div>
        {trendValue && (
          <span className={cn('flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-lg',
            trend === 'up' ? 'text-emerald-700 bg-emerald-50 border border-emerald-200'
            : trend === 'down' ? 'text-red-600 bg-red-50 border border-red-200'
            : 'text-[var(--fg-muted)] bg-[var(--surface-container)] border-[var(--border)]')}>
            {trend === 'up' && <ArrowUpRight className="h-3 w-3" />}
            {trend === 'down' && <ArrowDownRight className="h-3 w-3" />}
            {trendValue}
          </span>
        )}
      </div>
      {sparkData && <MiniSparkline data={sparkData} />}
      <div>
        <div className="font-bold text-2xl text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>{value}</div>
        <div className="text-sm text-[var(--fg-muted)] mt-0.5">{title}</div>
        {sub && <div className="text-[0.7rem] text-[var(--fg-subtle)] mt-0.5">{sub}</div>}
      </div>
    </div>
  )
}

/* ── Mini Sparkline ─────────────────────────── */
export function MiniSparkline({ data, color = 'var(--accent)' }: { data: number[]; color?: string }) {
  const max = Math.max(...data); const min = Math.min(...data); const range = max - min || 1
  const w = 100; const h = 28
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - ((v - min) / range) * (h - 4) - 2])
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const id = `spark-${color.replace('#', '')}`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-7" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ── Status Badge ───────────────────────────── */
const STATUS: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
  PROCESSING: 'bg-violet-50 text-violet-700 border-violet-200',
  SHIPPED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  DELIVERED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  CANCELLED: 'bg-red-50 text-red-700 border-red-200',
  REFUNDED: 'bg-gray-50 text-gray-500 border-gray-200',
  PAID: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  FAILED: 'bg-red-50 text-red-700 border-red-200',
  ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  INACTIVE: 'bg-gray-50 text-gray-500 border-gray-200',
  APPROVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-lg text-[0.65rem] font-bold border uppercase tracking-wider',
      STATUS[status] ?? 'bg-[var(--surface-container)] text-[var(--fg-muted)] border-[var(--border)]')}>
      {label ?? status.replace(/_/g, ' ')}
    </span>
  )
}

/* ── Page Header ────────────────────────────── */
export function PageHeader({ title, subtitle, backHref, actions }: {
  title: string; subtitle?: string; backHref?: string; actions?: ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
      <div className="flex items-start gap-3">
        {backHref && (
          <Link href={backHref} className="mt-1 p-1.5 rounded-lg hover:bg-[var(--surface-container)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        )}
        <div className="flex items-start gap-3">
          <div className="accent-bar mt-1 h-8" />
          <div>
            <h1 className="font-bold text-2xl text-[var(--fg)] leading-tight" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800 }}>{title}</h1>
            {subtitle && <p className="text-sm text-[var(--fg-muted)] mt-0.5">{subtitle}</p>}
          </div>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  )
}

/* ── Search Bar ─────────────────────────────── */
export function SearchBar({ value, onChange, placeholder = 'Search…', className }: {
  value: string; onChange: (v: string) => void; placeholder?: string; className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--fg-subtle)]" />
      <input type="search" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2.5 text-sm bv-input" style={{ borderRadius: '8px' }} />
    </div>
  )
}

/* ── Admin Select ───────────────────────────── */
export function AdminSelect({ value, onChange, options, placeholder, className, label }: {
  value: string; onChange: (v: string) => void
  options: { value: string; label: string }[]
  placeholder?: string; className?: string; label?: string
}) {
  return (
    <div className={label ? 'space-y-1' : ''}>
      {label && <label className="bv-label text-[var(--fg-muted)] block">{label}</label>}
      <select value={value} onChange={e => onChange(e.target.value)}
        className={cn('px-3 py-2.5 text-sm bg-[var(--input-bg)] border border-[var(--border)] text-[var(--fg)] outline-none focus:border-[var(--primary)] transition-colors cursor-pointer appearance-none pr-8', className)}
        style={{ borderRadius: '8px', backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center', backgroundSize: '16px' }}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

/* ── Admin Input ────────────────────────────── */
export function AdminInput({ label, error, required, className, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string; required?: boolean }) {
  return (
    <div className={cn('space-y-1', className)}>
      {label && <label className="bv-label text-[var(--fg-muted)] block">{label} {required && <span className="text-[var(--danger)]">*</span>}</label>}
      <input {...props}
        className={cn('w-full px-3 py-2.5 text-sm bv-input',
          error ? 'border-[var(--danger)]' : '',
          className)}
        style={{ borderRadius: '8px' }} />
      {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
    </div>
  )
}

/* ── Admin Textarea ─────────────────────────── */
export function AdminTextarea({ label, error, required, className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string; required?: boolean }) {
  return (
    <div className={cn('space-y-1', className)}>
      {label && <label className="bv-label text-[var(--fg-muted)] block">{label} {required && <span className="text-[var(--danger)]">*</span>}</label>}
      <textarea {...props} rows={props.rows ?? 4}
        className={cn('w-full px-3 py-2.5 text-sm bg-[var(--input-bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] outline-none focus:border-[var(--primary)] transition-colors resize-none',
          error ? 'border-[var(--danger)]' : '',
          className)}
        style={{ borderRadius: '8px' }} />
      {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
    </div>
  )
}

/* ── Toggle ─────────────────────────────────── */
export function Toggle({ checked, onChange, label, size = 'md' }: {
  checked: boolean; onChange: (v: boolean) => void; label?: string; size?: 'sm' | 'md'
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <div onClick={() => onChange(!checked)}
        className={cn('relative rounded-full transition-all duration-200 flex-shrink-0',
          size === 'sm' ? 'w-8 h-4' : 'w-11 h-6',
          checked ? 'bg-[var(--primary)]' : 'bg-[var(--border-2)]')}>
        <div className={cn('absolute top-0.5 rounded-full bg-white shadow transition-all duration-200',
          size === 'sm' ? 'w-3 h-3' : 'w-5 h-5',
          checked ? (size === 'sm' ? 'left-4' : 'left-5') : 'left-0.5')} />
      </div>
      {label && <span className="text-sm text-[var(--fg)]">{label}</span>}
    </label>
  )
}

/* ── Pagination ─────────────────────────────── */
export function Pagination({ page, pages, total, limit, onChange }: {
  page: number; pages: number; total: number; limit: number; onChange: (p: number) => void
}) {
  if (pages <= 1) return null
  const start = (page - 1) * limit + 1; const end = Math.min(page * limit, total)
  return (
    <div className="flex items-center justify-between mt-4">
      <span className="text-xs text-[var(--fg-subtle)]">Showing {start}–{end} of {total}</span>
      <div className="flex items-center gap-1">
        {[{ fn: page - 1, Icon: ChevronLeft, dis: page === 1 }, { fn: page + 1, Icon: ChevronRight, dis: page === pages }].map(({ fn, Icon, dis }, i) => (
          <button key={i} onClick={() => onChange(fn)} disabled={dis}
            className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--fg-muted)] hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-40 disabled:cursor-not-allowed transition-all">
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>
    </div>
  )
}

/* ── Toast ──────────────────────────────────── */
export function Toast({ message, type = 'success', onClose }: { message: string; type?: 'success'|'error'|'info'; onClose?: () => void }) {
  return (
    <div className={cn('fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl border max-w-sm animate-fadeUp',
      type === 'success' ? 'bg-emerald-600 text-white border-emerald-700'
      : type === 'error' ? 'bg-[var(--danger)] text-white border-red-700'
      : 'bg-[var(--primary)] text-white border-[#0d1c32]')}>
      {type === 'success' && <Check className="h-4 w-4 shrink-0" />}
      {type === 'error' && <AlertCircle className="h-4 w-4 shrink-0" />}
      <span className="text-sm font-medium">{message}</span>
      {onClose && <button onClick={onClose} className="ml-2 opacity-75 hover:opacity-100"><X className="h-4 w-4" /></button>}
    </div>
  )
}

/* ── Modal ──────────────────────────────────── */
export function Modal({ open, onClose, title, children, width = 'max-w-lg' }: {
  open: boolean; onClose: () => void; title: string; children: ReactNode; width?: string
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (open) document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={cn('relative bg-[var(--card-bg)] rounded-2xl shadow-2xl border border-[var(--border)] w-full animate-fadeIn', width)}>
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <h2 className="font-semibold text-lg text-[var(--fg)]" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700 }}>{title}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--surface-container)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

/* ── Data Table ─────────────────────────────── */
export function DataTable({ columns, rows, className }: {
  columns: { key: string; label: string; className?: string }[]
  rows: Record<string, ReactNode>[]; className?: string
}) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-[var(--border)]', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[var(--surface-container-low)] border-b border-[var(--border)]">
            {columns.map(col => (
              <th key={col.key} className={cn('px-5 py-3.5 text-left bv-label text-[var(--fg-subtle)]', col.className)}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {rows.map((row, i) => (
            <tr key={i} className="bg-[var(--card-bg)] hover:bg-[var(--surface-container-low)] transition-colors">
              {columns.map(col => <td key={col.key} className={cn('px-5 py-4 text-[0.9375rem]', col.className)}>{row[col.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── Btn ────────────────────────────────────── */
export function Btn({ children, variant = 'primary', size = 'md', loading, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary'|'secondary'|'ghost'|'danger'|'gold'; size?: 'sm'|'md'|'lg'; loading?: boolean
}) {
  return (
    <button {...props} disabled={loading || props.disabled}
      className={cn('inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed',
        size === 'sm' ? 'text-xs px-3 py-1.5' : size === 'lg' ? 'text-base px-6 py-3.5' : 'text-sm px-4 py-2.5',
        variant === 'primary' ? 'bg-[var(--primary)] text-white hover:bg-[#0d1c32]'
        : variant === 'gold' ? 'bg-[var(--accent)] text-white hover:bg-[#b8913f]'
        : variant === 'secondary' ? 'bg-[var(--surface-container)] text-[var(--fg)] hover:bg-[var(--surface-container-high)] border border-[var(--border)]'
        : variant === 'danger' ? 'bg-[var(--danger)] text-white hover:opacity-90'
        : 'bg-transparent text-[var(--fg-muted)] hover:bg-[var(--surface-container)] hover:text-[var(--fg)]',
        className)}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  )
}

/* ── Section Card ───────────────────────────── */
export function SectionCard({ title, subtitle, children, actions, className }: {
  title?: string; subtitle?: string; children: ReactNode; actions?: ReactNode; className?: string
}) {
  return (
    <div className={cn('card-base overflow-hidden', className)}>
      {(title || actions) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div>
            {title && <h3 className="font-semibold text-[var(--fg)] text-sm" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700 }}>{title}</h3>}
            {subtitle && <p className="text-xs text-[var(--fg-muted)] mt-0.5">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  )
}

/* ── Color Picker ───────────────────────────── */
export function ColorPicker({ label, value, onChange, presets }: {
  label?: string; value: string; onChange: (v: string) => void; presets?: string[]
}) {
  return (
    <div className="space-y-2">
      {label && <label className="bv-label text-[var(--fg-muted)] block">{label}</label>}
      <div className="flex items-center gap-3">
        <input type="color" value={value} onChange={e => onChange(e.target.value)}
          className="w-10 h-10 rounded-lg border border-[var(--border)] cursor-pointer bg-transparent p-0.5" />
        <input type="text" value={value} onChange={e => onChange(e.target.value)}
          className="flex-1 px-3 py-2 text-sm bv-input font-mono" style={{ borderRadius: '8px' }} maxLength={7} />
      </div>
      {presets && (
        <div className="flex gap-2 flex-wrap">
          {presets.map(c => (
            <button key={c} onClick={() => onChange(c)}
              className={cn('w-6 h-6 rounded-lg border-2 transition-transform hover:scale-110', value === c ? 'border-[var(--fg)]' : 'border-transparent')}
              style={{ background: c }} />
          ))}
        </div>
      )}
    </div>
  )
}

/* ── Empty State ────────────────────────────── */
export function EmptyState({ icon: Icon, title, description, action }: {
  icon: React.ElementType; title: string; description?: string; action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[var(--surface-container)] flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-[var(--outline-variant)]" />
      </div>
      <h3 className="font-semibold text-[var(--fg)] mb-1" style={{ fontFamily: 'Manrope, sans-serif' }}>{title}</h3>
      {description && <p className="text-sm text-[var(--fg-muted)] max-w-xs">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

/* ── Confirm Dialog ─────────────────────────── */
export function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel = 'Confirm', danger = false }: {
  open: boolean; onClose: () => void; onConfirm: () => void
  title: string; description?: string; confirmLabel?: string; danger?: boolean
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} width="max-w-sm">
      {description && <p className="text-sm text-[var(--fg-muted)] mb-5">{description}</p>}
      <div className="flex gap-3 justify-end">
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant={danger ? 'danger' : 'primary'} onClick={() => { onConfirm(); onClose() }}>{confirmLabel}</Btn>
      </div>
    </Modal>
  )
}

/* ── Tabs ───────────────────────────────────── */
export function Tabs({ tabs, active, onChange }: {
  tabs: { id: string; label: string; count?: number }[]; active: string; onChange: (id: string) => void
}) {
  return (
    <div className="flex gap-0.5 border-b border-[var(--border)] overflow-x-auto hide-scroll mb-6">
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onChange(tab.id)}
          className={cn('flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-all whitespace-nowrap',
            active === tab.id ? 'border-[var(--accent)] text-[var(--primary)]' : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]')}>
          {tab.label}
          {tab.count !== undefined && (
            <span className={cn('text-[0.65rem] font-bold px-1.5 py-0.5 rounded-lg',
              active === tab.id ? 'bg-[var(--accent)]/15 text-[#8B6914]' : 'bg-[var(--surface-container)] text-[var(--fg-muted)]')}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
