// design: var(--accent) var(--primary) Manrope
import { Metadata } from 'next'
import HeroBanner from './_components/hero-banner'
import FeaturesBar from './_components/features-bar'
import ShopByCategory from './_components/shop-by-category'
import FeaturedProducts from './_components/featured-products'
import ServicesSection from './_components/services-section'
import WhyChooseUs from './_components/why-choose-us'
import BrandShowcase from './_components/brand-showcase'
import RealStore from './_components/real-store'
import Testimonials from './_components/testimonials'
import HomepageFaq from './_components/homepage-faq'
import StayUpdated from './_components/stay-updated'

export const metadata: Metadata = {
  title: 'Bharat Volt Electronics — Premium Home Appliances & Electronics India',
  description: 'Shop India\'s finest kitchen chimneys, water purifiers, smart gadgets & LED lighting. Free installation, 5-year warranty.',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <HeroBanner />
      <WhyChooseUs />
      <ShopByCategory />
      <FeaturedProducts />
      <ServicesSection />
      <BrandShowcase />
      <RealStore />
      <Testimonials />
      <HomepageFaq />
      <StayUpdated />
    </div>
  )
}
