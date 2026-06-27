'use client'

import { MapPin, Clock, Phone } from 'lucide-react'

export default function RealStore() {
  return (
    <section className="section-pad bg-[var(--bg)]">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-12">
          <p className="bv-label text-[var(--accent)] mb-2">VISIT US</p>
          <h2 className="bv-h2 text-[var(--fg)]">Your Local Electronics Showroom</h2>
          <p className="text-[var(--fg-muted)] mt-2 max-w-xl text-[0.9375rem] leading-relaxed">
            We are not just a website. We are real people in a real store in Jaipur, dedicated to serving our community with honest advice and genuine products.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Photos Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="relative group overflow-hidden rounded-xl">
              <img src="/api/placeholder/400/300" alt="Showroom Exterior" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                <p className="text-white text-xs font-semibold">Store Exterior</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl">
              <img src="/api/placeholder/400/300" alt="Showroom Interior" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                <p className="text-white text-xs font-semibold">Inside Showroom</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl">
              <img src="/api/placeholder/400/300" alt="Owner and Staff" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                <p className="text-white text-xs font-semibold">Our Team</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl">
              <img src="/api/placeholder/400/300" alt="Installation Team" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                <p className="text-white text-xs font-semibold">Installation Experts</p>
              </div>
            </div>
          </div>

          {/* Details & Map */}
          <div className="card-base p-6 lg:p-8 flex flex-col h-full border border-[var(--border)]">
            <h3 className="text-xl font-bold text-[var(--fg)] mb-6" style={{ fontFamily: 'Manrope, sans-serif' }}>Bharat Volt Electronics</h3>
            
            <div className="space-y-5 mb-8 flex-1">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                  123, Main Market Road,<br/>
                  Near Clock Tower, Vaishali Nagar,<br/>
                  Jaipur, Rajasthan 302021
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <div className="text-sm text-[var(--fg-muted)]">
                  <p className="font-semibold text-[var(--fg)] mb-1">Opening Hours</p>
                  <p>Mon - Sat: 9:00 AM - 9:00 PM</p>
                  <p>Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[var(--accent)] shrink-0" />
                <p className="text-sm font-medium text-[var(--fg)]">
                  +91 98765 43210
                </p>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="w-full h-40 bg-[var(--surface-container)] rounded-lg flex items-center justify-center border border-[var(--border)] relative overflow-hidden group">
              <img src="/api/placeholder/800/400" alt="Google Map View" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                <a href="#" className="btn-gold px-6 py-2.5 rounded-lg text-xs font-semibold shadow-lg">Get Directions</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
