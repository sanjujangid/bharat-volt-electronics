'use client'

const brands = [
  { name: 'Aerixa', tagline: 'Premium Appliances' },
  { name: 'Havells', tagline: 'Electricals' },
  { name: 'Bajaj', tagline: 'Home Appliances' },
  { name: 'Crompton', tagline: 'Fans & Lighting' },
  { name: 'V-Guard', tagline: 'Electronics' },
  { name: 'KENT', tagline: 'Water Purifiers' },
  { name: 'Livpure', tagline: 'RO Systems' },
  { name: 'AO Smith', tagline: 'Water Heaters' },
]

export default function BrandShowcase() {
  return (
    <section className="section-pad-sm bg-[var(--surface)] border-y border-[var(--border)]" aria-label="Trusted brands we carry">
      <div className="container mb-8">
        <div className="text-center">
          <p className="bv-label text-[var(--accent)] mb-2">AUTHORIZED PARTNERS</p>
          <h2 className="bv-h2 text-[var(--fg)] mb-2">Brands We Deal In</h2>
        </div>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[var(--surface)] to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[var(--surface)] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap gap-0 items-center">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="inline-flex flex-col items-center justify-center px-12 border-r border-[var(--border)] last:border-0 min-w-[160px] group cursor-default"
            >
              <span className="font-display font-bold text-xl text-[var(--fg)]/40 group-hover:text-[var(--primary)] transition-colors duration-300">
                {brand.name}
              </span>
              <span className="text-[0.65rem] text-[var(--fg-muted)] mt-0.5 tracking-wide">
                {brand.tagline}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
