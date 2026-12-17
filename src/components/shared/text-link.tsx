import Link from 'next/link'

/** An in-text link with a quiet underline that darkens on hover */
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="underline decoration-foreground/20 underline-offset-4 hover:text-foreground hover:decoration-foreground">
      {children}
    </Link>
  )
}
