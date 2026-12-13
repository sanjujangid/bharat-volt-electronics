type Link = { name: string; href: string }

/** The top bar, from 1024 px */
export const NAV: Link[] = [
  { name: 'Products', href: '/products' },
  { name: 'RO purifiers', href: '/ro' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

/** The ☰ menu: every page, in the spec order */
export const MENU: Link[] = [
  { name: 'Home', href: '/' },
  ...NAV.slice(0, 5),
  { name: 'Guides', href: '/blog' },
  { name: 'Contact', href: '/contact' },
  { name: 'Work with us', href: '/join' },
]

/** The footer's Site column */
export const SITE_LINKS: Link[] = [
  ...NAV,
  { name: 'Guides', href: '/blog' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Customer stories', href: '/testimonials' },
  { name: 'Work with us', href: '/join' },
]
