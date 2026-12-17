import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import { Section } from '@/components/shared/section'
import { CtaBand } from '@/components/shared/cta-band'
import { getPost, posts } from '@/content/site-content'

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug)
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/blog/${p.slug}` } } : {}
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  if (!p) notFound()

  return (
    <>
      <article>
        <header className="border-b bg-card">
          <div className="container-page max-w-3xl py-14 md:py-20">
            <Link href="/blog" className="mb-8 inline-flex items-center gap-1 text-sm text-soft-foreground hover:text-foreground">
              <ChevronLeft className="size-4" strokeWidth={1.5} /> Buying guides
            </Link>
            <h1 className="text-[34px] tracking-[-0.02em] md:text-[44px]">{p.title}</h1>
            <p className="mt-4 text-lg text-soft-foreground">{p.summary}</p>
            <p className="mt-6 font-mono text-xs text-muted-foreground"><time dateTime={p.date}>{fmtDate(p.date)}</time> · {p.readMinutes} min read</p>
          </div>
        </header>
        <Section>
          <div className="mx-auto max-w-2xl space-y-10">
            {p.sections.map(s => (
              <section key={s.heading} className="space-y-3">
                <h2 className="text-xl">{s.heading}</h2>
                {s.body.map((para, i) => <p key={i} className="text-[16px] leading-relaxed text-soft-foreground">{para}</p>)}
              </section>
            ))}
          </div>
        </Section>
      </article>
      <CtaBand title="Want a second opinion" lead="Send your stove size and wall width on WhatsApp and we will suggest a model" />
    </>
  )
}
