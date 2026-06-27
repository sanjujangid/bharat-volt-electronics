'use client'

import { useState } from 'react'
import { generateAccessibilityReport, testPaletteAccessibility } from '@/lib/accessibility'
import { colorPalettes } from '@/lib/theme'
import { Check, X, AlertTriangle, Eye, EyeOff } from 'lucide-react'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default function ThemeShowcase() {
  const [showAccessibility, setShowAccessibility] = useState(false)

  // Use hardcoded palette for now to avoid theme provider issues
  const currentPalette = colorPalettes['vercel-dark'] || colorPalettes[Object.keys(colorPalettes)[0]]
  const accessibilityReport = generateAccessibilityReport(colorPalettes)
  const currentAccessibility = testPaletteAccessibility(currentPalette)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <Check className="h-4 w-4 text-green-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'fail':
        return <X className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass':
        return 'text-green-500'
      case 'warning':
        return 'text-yellow-500'
      case 'fail':
        return 'text-red-500'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold mb-4 text-gradient">
            Theme Showcase & Accessibility
          </h1>
          <p className="text-xl text-[var(--fg-muted)] max-w-3xl mx-auto">
            Explore our premium color palettes designed for electronics e-commerce with macOS-inspired aesthetics
          </p>
        </div>

        {/* Current Theme Display */}
        <div className="card-premium mb-8 bg-white rounded-lg shadow-sm border border-[var(--border)] overflow-hidden">
          <div className="p-6 border-b border-[var(--border)]">
            <h3 className="text-xl font-semibold flex items-center justify-between">
              <span>Current Theme: {currentPalette.displayName}</span>
              <button
                onClick={() => setShowAccessibility(!showAccessibility)}
                className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
              >
                {showAccessibility ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {showAccessibility ? 'Hide' : 'Show'} Accessibility
              </button>
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {/* Color Swatches */}
              {Object.entries(currentPalette.colors).slice(0, 8).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div
                    className="w-full h-20 rounded-lg mb-2 border border-[var(--border)]"
                    style={{ backgroundColor: value }}
                  />
                  <div className="text-sm font-medium">{key}</div>
                  <div className="text-xs text-[var(--fg-muted)] font-mono">{value}</div>
                </div>
              ))}
            </div>

            {/* Accessibility Info */}
            {showAccessibility && (
              <div className="border-t border-[var(--border)] pt-6">
                <h3 className="font-semibold mb-4">Accessibility Test Results</h3>
                <div className="space-y-3">
                  {currentAccessibility.tests.map((test, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-[var(--surface-container)] rounded-lg">
                      <div>
                        <div className="font-medium">{test.name}</div>
                        <div className="text-sm text-[var(--fg-muted)]">
                          Contrast Ratio: {test.ratio.ratio}:1
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(test.status)}
                        <span className={`text-sm ${getStatusColor(test.status)}`}>
                          {test.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-[var(--surface-container-low)] rounded-lg">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(currentAccessibility.overall)}
                    <span className="font-medium">
                      Overall Status: {currentAccessibility.overall.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* All Themes Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">All Available Themes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(colorPalettes).map(([key, paletteData]) => (
              <div
                key={key}
                className={`card-premium bg-white rounded-lg shadow-sm border border-[var(--border)] overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform ${
                  'vercel-dark' === key ? 'ring-2 ring-[var(--primary)]' : ''
                }`}
                onClick={() => {
                  // setPalette(key) - disabled for now
                }}
              >
                <div className="p-6 border-b border-[var(--border)]">
                  <h3 className="text-lg font-semibold flex items-center justify-between">
                    <span>{paletteData.displayName}</span>
                    {getStatusIcon(
                      accessibilityReport.palettes[key]?.overall || 'unknown'
                    )}
                  </h3>
                </div>
                <div className="p-6">
                  {/* Color Preview */}
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    <div
                      className="w-full h-12 rounded border border-[var(--border)]"
                      style={{ backgroundColor: paletteData.colors.primary }}
                      title="Primary"
                    />
                    <div
                      className="w-full h-12 rounded border border-[var(--border)]"
                      style={{ backgroundColor: paletteData.colors.secondary }}
                      title="Secondary"
                    />
                    <div
                      className="w-full h-12 rounded border border-[var(--border)]"
                      style={{ backgroundColor: paletteData.colors.accent }}
                      title="Accent"
                    />
                    <div
                      className="w-full h-12 rounded border border-[var(--border)]"
                      style={{ backgroundColor: paletteData.colors.background }}
                      title="Background"
                    />
                  </div>

                  {/* Demo Content */}
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <button
                        className="px-3 py-1.5 rounded-md text-white text-sm font-medium"
                        style={{ background: paletteData.gradients.primary }}
                      >
                        Primary Button
                      </button>
                      <button className="px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50">
                        Secondary
                      </button>
                    </div>
                    <div className="p-3 rounded-lg border" style={{ backgroundColor: paletteData.colors.muted }}>
                      <div className="text-sm" style={{ color: paletteData.colors['muted-foreground'] }}>
                        Muted text example
                      </div>
                    </div>
                  </div>

                  {/* Accessibility Status */}
                  <div className="mt-4 pt-4 border-t border-[var(--border)]">
                    <div className="flex items-center justify-between text-sm">
                      <span>Accessibility</span>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(
                          accessibilityReport.palettes[key]?.overall || 'unknown'
                        )}
                        <span className={getStatusColor(
                          accessibilityReport.palettes[key]?.overall || 'unknown'
                        )}>
                          {accessibilityReport.palettes[key]?.overall?.toUpperCase() || 'UNKNOWN'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Summary */}
        <div className="card-premium bg-white rounded-lg shadow-sm border border-[var(--border)] overflow-hidden">
          <div className="p-6 border-b border-[var(--border)]">
            <h3 className="text-xl font-semibold">Accessibility Summary</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[var(--fg)]">
                  {accessibilityReport.summary.total}
                </div>
                <div className="text-sm text-[var(--fg-muted)]">Total Themes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">
                  {accessibilityReport.summary.pass}
                </div>
                <div className="text-sm text-[var(--fg-muted)]">Pass WCAG AAA</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-500">
                  {accessibilityReport.summary.warning}
                </div>
                <div className="text-sm text-[var(--fg-muted)]">Pass WCAG AA</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">
                  {accessibilityReport.summary.fail}
                </div>
                <div className="text-sm text-[var(--fg-muted)]">Needs Improvement</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
