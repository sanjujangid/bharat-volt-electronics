import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqs } from '@/content/site-content'

export function FaqList({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible defaultValue="0" className="border-t">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={String(i)}>
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
