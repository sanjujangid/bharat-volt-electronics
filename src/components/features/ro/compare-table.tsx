import Link from 'next/link'
import { productsIn, RO_COMMON_SPECS } from '@/content/products'

const ALL = ['Storage', 'Purification rate', 'Max input TDS', 'Warranty']

/** Model-specific differences side by side; what every model shares is stated once above */
export function CompareTable() {
  const shared = RO_COMMON_SPECS.filter(s => ALL.includes(s.label)).map(s => `${s.label}: ${s.value}`).join(' · ')
  return (
    <div className="space-y-4">
      <p className="text-sm text-soft-foreground">All models: {shared}.</p>
      <div className="overflow-x-auto rounded-2xl border bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring" data-compare tabIndex={0} role="region" aria-label="Compare models">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b text-muted-foreground">
              <th scope="col" className="sticky left-0 z-10 bg-card px-4 py-3 font-medium">Model</th>
              <th scope="col" className="px-4 py-3 font-medium">Series</th>
              <th scope="col" className="px-4 py-3 font-medium">Purification</th>
              <th scope="col" className="px-4 py-3 font-medium">Colours</th>
              <th scope="col" className="px-4 py-3 font-medium">Highlights</th>
            </tr>
          </thead>
          <tbody>
            {productsIn('ro').map(p => (
              <tr key={p.slug} className="border-b last:border-b-0">
                <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 font-medium">
                  <Link href={`/products/${p.slug}`} className="hover:text-primary">{p.name}</Link>
                </th>
                <td className="px-4 py-3 text-soft-foreground">{p.series}</td>
                <td className="px-4 py-3 font-mono text-xs">{p.specs.find(s => s.label === 'Purification')?.value}</td>
                <td className="px-4 py-3">{p.colours?.map(c => c.label).join(', ')}</td>
                <td className="px-4 py-3 text-soft-foreground">{p.features?.slice(0, 2).join(' · ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
