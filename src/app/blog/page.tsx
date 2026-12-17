import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHeader, Section } from '@/components/shared/section'
import { Reveal } from '@/components/shared/reveal'
import { posts } from '@/content/site-content'

export const metadata: Metadata = { alternates: { canonical: '/blog' },
  title: 'Buying guides',
  description: 'Short guides on choosing a kitchen chimney size, BLDC motors and gas stove tops.',
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Buying guides" lead="Short answers to the questions we hear most at the counter" />
      <Section>
        <div className="divide-y border-y">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link href={`/blog/${p.slug}`} className="group grid gap-2 py-8 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
                <div className="space-y-2">
                  <h2 className="text-xl transition-colors group-hover:text-primary md:text-2xl">{p.title}</h2>
                  <p className="text-soft-foreground">{p.summary}</p>
                </div>
                <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
                  <span><time dateTime={p.date}>{fmtDate(p.date)}</time> · {p.readMinutes} min</span>
                  <ArrowRight className="size-4 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-primary" strokeWidth={1.5} aria-hidden="true" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
