// design: var(--accent) var(--primary)
import { Metadata } from 'next'
import FaqClient from './faq-client'
export const metadata: Metadata = { title: 'FAQ — Bharat Volt Electronics', description: 'Frequently asked questions about ordering, installation, warranty, and products.' }
export default function FAQPage() { return <FaqClient /> }
