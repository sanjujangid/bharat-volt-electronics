import { Reveal } from '@/components/shared/reveal'
import { testimonials } from '@/content/site-content'

export function TestimonialGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.05}>
          <figure className="flex h-full flex-col justify-between gap-6 rounded-xl border bg-card p-6">
            <blockquote className="text-[16px] leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="text-sm">
              <span className="font-medium">{t.name}</span>
              <span className="text-muted-foreground"> · {t.area} · {t.product}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}
