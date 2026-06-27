import { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Clock, ArrowRight, Briefcase, Heart, Zap, Users, Coffee, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Careers — Join Bharat Volt Electronics',
  description: 'Build your career at Bharat Volt Electronics. Join a fast-growing team that is transforming how India buys and uses premium electronics.',
}

const openings = [
  {
    title: 'Senior Frontend Developer',
    dept: 'Engineering',
    location: 'Jaipur, Rajasthan',
    type: 'Full-time',
    exp: '3–5 years',
    desc: 'Build world-class shopping experiences with Next.js, TypeScript, and our luxury design system. Own frontend performance and accessibility.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    urgent: true,
  },
  {
    title: 'Product Manager',
    dept: 'Product',
    location: 'Jaipur / Remote',
    type: 'Full-time',
    exp: '2–4 years',
    desc: 'Shape the roadmap for India\'s fastest-growing electronics platform. Work at the intersection of technology, business, and customer experience.',
    tags: ['Strategy', 'Analytics', 'B2C'],
    urgent: false,
  },
  {
    title: 'Digital Marketing Specialist',
    dept: 'Marketing',
    location: 'Jaipur, Rajasthan',
    type: 'Full-time',
    exp: '2–3 years',
    desc: 'Drive growth through performance marketing, SEO, and social media. Manage ₹50L+ monthly ad spend and grow our organic presence.',
    tags: ['SEO', 'Google Ads', 'Meta Ads'],
    urgent: false,
  },
//   {
//     title: 'Solar Energy Consultant',
//     dept: 'Sales',
//     location: 'Jaipur / Pan-India',
//     type: 'Full-time',
//     exp: '1–3 years',
//     desc: 'Help Indian families go solar. Conduct site surveys, prepare proposals, and guide customers through the subsidy application process.',
//     tags: ['Solar', 'Sales', 'Technical'],
//     urgent: true,
//   },
  {
    title: 'Customer Success Manager',
    dept: 'Customer Service',
    location: 'Jaipur, Rajasthan',
    type: 'Full-time',
    exp: '1–3 years',
    desc: 'Be the voice of Bharat Volt. Ensure every customer has an exceptional experience from order placement to post-installation support.',
    tags: ['CRM', 'Support', 'Communication'],
    urgent: false,
  },
  {
    title: 'Field Service Technician',
    dept: 'Operations',
    location: 'Multiple Cities',
    type: 'Full-time',
    exp: '1–2 years',
    desc: 'Install and service kitchen chimneys and water purifiers at customer homes. Join our growing pan-India service network.',
    tags: ['Installation', 'Electrical', 'Field Work'],
    urgent: false,
  },
]

const benefits = [
  { icon: TrendingUp, title: 'Competitive Salary', desc: 'Market-beating CTC with annual performance reviews and equity options for senior roles.' },
  { icon: Heart, title: 'Health Insurance', desc: 'Comprehensive medical, dental, and vision coverage for you and your immediate family.' },
  { icon: Zap, title: 'Product Discounts', desc: '40% employee discount on all Bharat Volt products for you and your family members.' },
  { icon: Users, title: 'Team Culture', desc: 'Regular team outings, hackathons, and a flat hierarchy where every voice matters.' },
  { icon: Coffee, title: 'Flexible Work', desc: 'Hybrid work model for most roles. Results over face-time, always.' },
  { icon: Briefcase, title: 'Career Growth', desc: 'Clear growth paths, mentorship, and a learning budget of ₹50,000/year for every employee.' },
]

const deptColors: Record<string, string> = {
  Engineering: 'bg-blue-50 text-blue-700 border-blue-200',
  Product: 'bg-violet-50 text-violet-700 border-violet-200',
  Marketing: 'bg-amber-50 text-amber-700 border-amber-200',
  Sales: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Customer Service': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  Operations: 'bg-orange-50 text-orange-700 border-orange-200',
}

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">

      {/* Hero */}
      <section className="gradient-hero text-white section-pad-lg relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <div className="badge-gold mb-6">We're Hiring</div>
          <h1 className="font-display text-display-xl text-white mb-5">
            Build the Future of Electronics Retail in India
          </h1>
          <p className="text-white/70 text-xl leading-relaxed mb-8">
            Join a passionate team of 120+ people transforming how 50,000+ Indian families discover,
            buy, and use premium electronics. Fast growth. Real impact. Great people.
          </p>
          <a
            href="#openings"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-semibold shadow-[var(--shadow-gold)] hover:bg-[#b8913f] hover:-translate-y-0.5 transition-all"
          >
            View Open Positions <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Culture stats */}
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[var(--border)]">
            {[
              { val: '120+', lbl: 'Team Members' },
              { val: '4.7★', lbl: 'Glassdoor Rating' },
              { val: '92%', lbl: 'Employee Retention' },
              { val: '3 Yrs', lbl: 'Avg. Tenure' },
            ].map(s => (
              <div key={s.lbl} className="py-8 text-center">
                <div className="font-display text-3xl font-bold text-[var(--primary)] mb-1">{s.val}</div>
                <div className="text-sm text-[var(--fg-muted)]">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad bg-[var(--bg)]">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-3">Why Join Us</p>
            <h2 className="font-display text-display-md text-[var(--fg)] mb-4">Benefits & Perks</h2>
            <p className="text-[var(--fg-muted)] text-base max-w-xl mx-auto">
              We believe that when our team thrives, our customers win too. Here's what you can expect when you join Bharat Volt.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <div key={i} className="card-base p-6 flex gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-[var(--surface-container)] flex items-center justify-center shrink-0 group-hover:bg-[var(--accent)]/10 transition-colors">
                  <b.icon className="h-5 w-5 text-[var(--accent)]" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--fg)] mb-1.5">{b.title}</h3>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section id="openings" className="section-pad bg-[var(--surface-container)]">
        <div className="container">
          <div className="flex items-start justify-between mb-10 gap-4 flex-wrap">
            <div className="flex items-start gap-4">
              <div className="accent-bar mt-1" />
              <div>
                <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-2">Open Roles</p>
                <h2 className="font-display text-display-md text-[var(--fg)]">Current Openings</h2>
                <p className="text-[var(--fg-muted)] text-sm mt-1">{openings.length} positions across {[...new Set(openings.map(o => o.dept))].length} departments</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {openings.map((job, i) => (
              <div key={i} className="card-luxury p-6 flex flex-col sm:flex-row sm:items-center gap-4 group">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={cn('text-xs font-semibold px-2.5 py-0.5 rounded-full border', deptColors[job.dept] ?? '')}>
                      {job.dept}
                    </span>
                    {job.urgent && (
                      <span className="badge-sale">Urgent</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg text-[var(--fg)] mb-1 group-hover:text-[var(--accent)] transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-3">{job.desc}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--fg-muted)]">
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                    <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{job.type}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{job.exp}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {job.tags.map(tag => (
                      <span key={tag} className="text-[0.65rem] px-2 py-0.5 rounded-full bg-[var(--surface-container-low)] text-[var(--fg-muted)] border border-[var(--border)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0">
                  <a
                    href={`mailto:careers@bharatvolt.com?subject=Application: ${job.title}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:bg-[var(--primary-light)] hover:-translate-y-0.5 transition-all shadow-[var(--shadow-md)] whitespace-nowrap"
                  >
                    Apply Now <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Don't see your role */}
          <div className="mt-10 card-base p-8 text-center">
            <h3 className="font-display text-xl text-[var(--fg)] mb-2">Don't see the right role?</h3>
            <p className="text-[var(--fg-muted)] text-sm mb-5 max-w-md mx-auto">
              We're always looking for exceptional talent. Send us your resume and tell us how you'd contribute to Bharat Volt's mission.
            </p>
            <a
              href="mailto:careers@bharatvolt.com?subject=Open Application"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[var(--accent)] text-[var(--primary)] font-semibold text-sm shadow-[var(--shadow-gold)] hover:bg-[#b8913f] hover:-translate-y-0.5 transition-all"
            >
              Send Open Application
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
