import { Metadata } from 'next'
import Link from 'next/link'
import { Shield, Heart, Globe, Zap, Award, Users, MapPin, ArrowRight, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Bharat Volt Electronics — our story, mission, values, and the team behind India\'s trusted premium electronics store.',
  openGraph: {
    title: 'About Bharat Volt Electronics',
    description: 'Our story, mission, and team behind India\'s trusted premium electronics store.',
  },
}

const milestones = [
  {
    year: '2026',
    title: 'Founded',
    desc: 'Started as a single showroom in Jaipur with a mission to bring genuine premium electronics to local homes.',
  },
  {
    year: '2026',
    title: 'Online Launch',
    desc: 'Launched our e-commerce platform, offering Rajasthan delivery.',
  },
  {
    year: 'Present',
    title: 'Growing Fast',
    desc: 'Reached 100+ happy customers and offering same day installation in Jaipur district.',
  },
]

const values = [
  {
    icon: Shield,
    title: 'Quality First',
    desc: 'We carry only ISI/BEE certified products from authorized manufacturers. Every product is tested before it reaches you.',
  },
  {
    icon: Heart,
    title: 'Customer-Centric',
    desc: 'Every decision we make starts with one question: is this good for our customer? That\'s been our guiding principle since Day 1.',
  },
  {
    icon: Globe,
    title: 'Sustainability',
    desc: 'From energy-efficient LEDs to advanced water purifiers, we champion products that reduce your carbon footprint and utility bills.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    desc: 'We continuously scout for the latest technology so you don\'t have to. Smart home, IoT, and automated appliances — we bring the future to your door.',
  },
]

const stats = [
  { value: '100+', label: 'Happy Customers', icon: Users },
  { value: '15+', label: 'Premium Products', icon: Award },
  { value: 'Jaipur', label: 'District Service', icon: MapPin },
  { value: '3', label: 'Months Serving', icon: Shield },
]

const team = [
  {
    name: 'Mukesh Jangir',
    role: 'Founder & CEO',
    initials: 'MJ',
    bio: '15 years in consumer electronics. Ex-Havells. Passionate about bringing quality technology to every Indian home.',
  },
  {
    name: 'Priya Mehta',
    role: 'Chief Operations Officer',
    initials: 'PM',
    bio: 'Supply chain expert with a track record of building zero-defect fulfilment systems at scale across India.',
  },
  {
    name: 'Sanjay Jangid',
    role: 'Head of Technology',
    initials: 'SJ',
    bio: 'Full-stack engineer and smart home automation enthusiast. Leads product development and our smart home integration strategy.',
  },
  {
    name: 'Sunita Rao',
    role: 'Customer Experience',
    initials: 'SR',
    bio: 'Built our 5-star rated support system from scratch. Believes that exceptional service is what truly differentiates a brand.',
  },
]

const partners = ['Aerixa', 'KENT', 'Faber', 'Havells', 'Crompton', 'Luminous', 'ILIV', 'Anchor', 'Syska', 'Usha', 'Polycab']

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">

      {/* ── Hero ──────────────────────────────────────── */}
      <section className="gradient-hero text-white section-pad-lg relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="badge-gold mb-6">Our Story</div>
            <h1 className="font-display text-display-xl text-white mb-6 text-balance">
              Empowering Indian Homes with{' '}
              <span className="text-gradient-gold">Premium Technology</span>
            </h1>
            <p className="text-white/70 text-xl leading-relaxed mb-8 max-w-2xl">
              Bharat Volt Electronics has been on a mission to make world-class electronics
              accessible, affordable, and backed by honest after-sales service — for local families.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-semibold text-[0.9375rem] shadow-[var(--shadow-gold)] hover:bg-[#b8913f] hover:-translate-y-0.5 transition-all"
              >
                Shop Our Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/25 text-white font-medium hover:bg-white/10 transition-all"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────── */}
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[var(--border)]">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center py-10 px-4 group">
                <div className="w-11 h-11 rounded-xl bg-[var(--surface-container)] flex items-center justify-center mb-3 group-hover:bg-[var(--accent)]/10 transition-colors">
                  <s.icon className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
                </div>
                <div className="font-display text-3xl font-bold text-[var(--fg)] mb-1">{s.value}</div>
                <div className="text-sm text-[var(--fg-muted)]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ───────────────────────────────────── */}
      <section className="section-pad bg-[var(--bg)]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="accent-bar mt-1" />
                <div>
                  <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-2">Our Mission</p>
                  <h2 className="font-display text-display-md text-[var(--fg)]">
                    Making Premium Technology Accessible to Every Indian
                  </h2>
                </div>
              </div>
              <p className="text-[var(--fg-muted)] text-base leading-relaxed mb-6">
                India deserves the same quality of home appliances and electronics that the world enjoys —
                without the premium markup, without the uncertainty of authenticity, and with the
                peace of mind that comes from genuine after-sales support.
              </p>
              <p className="text-[var(--fg-muted)] text-base leading-relaxed mb-8">
                We built Bharat Volt to bridge that gap. Every product we carry is hand-selected,
                certified, and backed by our own service network — so you can buy with complete confidence.
              </p>
              <ul className="space-y-3">
                {[
                  'Only 100% genuine, ISI/BEE certified products',
                  'Transparent pricing with no hidden charges',
                  'Same day installation in Jaipur',
                  'Fast delivery across Rajasthan',
                  // 'Government subsidy assistance for solar products',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[var(--fg)]">
                    <CheckCircle className="h-4.5 w-4.5 text-[var(--accent)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual block */}
            <div className="relative">
              <div className="gradient-hero rounded-3xl p-10 text-white relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10"
                  style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />
                <div className="font-display text-5xl font-bold text-[var(--accent)] mb-2">3</div>
                <div className="text-white/70 text-sm mb-8">Months Serving Customers</div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { v: '100+', l: 'Happy Customers' },
                    { v: 'Jaipur', l: 'Same Day Install' },
                    { v: '15+', l: 'Premium Products' },
                    { v: '4.8★', l: 'Customer Rating' },
                  ].map(s => (
                    <div key={s.l} className="bg-white/8 rounded-xl p-4">
                      <div className="font-display text-xl font-bold text-[var(--accent)]">{s.v}</div>
                      <div className="text-white/55 text-xs mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────── */}
      <section className="section-pad bg-[var(--surface-container)]">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-3">What Drives Us</p>
            <h2 className="font-display text-display-md text-[var(--fg)] mb-4">Our Core Values</h2>
            <p className="text-[var(--fg-muted)] text-base max-w-xl mx-auto">
              Four principles that guide every decision we make — from the products we stock to how we treat our customers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={i} className="card-luxury p-6 group">
                <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center mb-5 group-hover:bg-[var(--accent)]/20 transition-colors">
                  <v.icon className="h-6 w-6 text-[var(--accent)]" strokeWidth={1.75} />
                </div>
                <h3 className="font-semibold text-[var(--fg)] mb-3 group-hover:text-[var(--accent)] transition-colors">{v.title}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────── */}
      <section className="section-pad bg-[var(--bg)]">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-3">Our Journey</p>
            <h2 className="font-display text-display-md text-[var(--fg)] mb-4">Our Growing Story</h2>
          </div>
          <div className="relative max-w-4xl mx-auto">
            {/* Centre line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--border)] -translate-x-1/2 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="card-base p-5 inline-block w-full md:w-auto md:max-w-xs">
                      <div className="badge-gold mb-2">{m.year}</div>
                      <h3 className="font-semibold text-[var(--fg)] mb-2">{m.title}</h3>
                      <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--accent)] border-4 border-[var(--bg)] mt-5 z-10 shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────── */}
      <section className="section-pad bg-[var(--surface-container)]">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-3">Our People</p>
            <h2 className="font-display text-display-md text-[var(--fg)] mb-4">The Team Behind Bharat Volt</h2>
            <p className="text-[var(--fg-muted)] text-base max-w-lg mx-auto">
              A passionate team of technology enthusiasts, service experts, and business builders — united by one goal.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((t, i) => (
              <div key={i} className="card-luxury p-6 text-center group">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-[var(--shadow-md)] group-hover:shadow-[var(--shadow-gold)] transition-shadow">
                  {t.initials}
                </div>
                <h3 className="font-semibold text-[var(--fg)] mb-0.5">{t.name}</h3>
                <p className="text-[var(--accent)] text-xs font-semibold uppercase tracking-wide mb-3">{t.role}</p>
                <p className="text-[var(--fg-muted)] text-sm leading-relaxed">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand Partners ────────────────────────────── */}
      <section className="section-pad-sm bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="container">
          <p className="text-center text-sm font-medium text-[var(--fg-muted)] uppercase tracking-wider mb-6">
            Authorized Dealer of India's Most Trusted Brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {partners.map(p => (
              <span key={p} className="font-display text-xl font-bold text-[var(--fg)]/25 hover:text-[var(--primary)] transition-colors cursor-default">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="section-pad gradient-hero text-white">
        <div className="container text-center">
          <h2 className="font-display text-display-md text-white mb-4">Ready to Experience the Bharat Volt Difference?</h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
            Browse our curated selection of 15+ premium products — all genuine, all certified, all backed by our service promise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-semibold text-[0.9375rem] shadow-[var(--shadow-gold)] hover:bg-[#b8913f] hover:-translate-y-0.5 transition-all">
              Shop Products <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/25 text-white font-medium hover:bg-white/10 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
