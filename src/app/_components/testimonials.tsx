'use client'

import { Star, CheckCircle } from 'lucide-react'

export default function Testimonials() {
  return (
    <section className="section-pad bg-[var(--surface-container-low)]" aria-labelledby="testimonials-heading">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-[var(--accent)] text-xs font-bold tracking-[0.12em] uppercase mb-2">
            REAL PROOF, REAL CUSTOMERS
          </p>
          <h2 id="testimonials-heading" className="font-display text-display-md text-[var(--fg)] mb-3">
            Don't Just Take Our Word For It
          </h2>
          <p className="text-[var(--fg-muted)] text-sm max-w-lg leading-relaxed">
            See actual Google Reviews, WhatsApp messages, and installation photos from our happy customers across Rajasthan.
          </p>
        </div>

        {/* Overall rating bar */}
        <div className="flex flex-wrap justify-center items-center gap-6 mb-12 p-5 rounded-2xl bg-white border border-[var(--border)] shadow-[var(--shadow-sm)] max-w-2xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="font-display text-5xl font-bold text-[var(--fg)]">4.8</div>
            <div>
              <div className="flex items-center gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-[var(--fg-muted)] text-sm">
                Based on <strong className="text-[var(--fg)]">120+</strong> Google Reviews
              </p>
            </div>
          </div>
          <a href="https://g.page/review" target="_blank" rel="noreferrer" className="btn-gold px-6 py-2.5 rounded-lg text-xs font-semibold shadow-lg shrink-0">
            Write a Review
          </a>
        </div>

        {/* Masonry Layout for varied reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          
          {/* Column 1: Google Review & Install Photo */}
          <div className="space-y-6">
            <div className="card-base p-6 border-t-4 border-t-amber-400 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">R</div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--fg)]">Rahul Sharma</p>
                    <p className="text-[0.65rem] text-[var(--fg-muted)]">Local Guide · 14 reviews</p>
                  </div>
                </div>
                {/* Google G logo placeholder */}
                <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-400 text-[10px]">G</div>
              </div>
              <div className="flex items-center gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
                <span className="text-[0.65rem] text-[var(--fg-muted)] ml-2">2 weeks ago</span>
              </div>
              <p className="text-sm text-[var(--fg)] leading-relaxed">
                "Best electronics shop in Vaishali Nagar! I bought a Faber chimney and an RO. The owner explained everything clearly, no hidden charges. The installation team came the very same day. Highly recommended!"
              </p>
            </div>
            
            <div className="relative group overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm bg-white">
              <img src="/api/placeholder/400/500" alt="Chimney Installation" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <p className="text-white text-sm font-semibold flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Chimney Installation</p>
                <p className="text-white/70 text-xs mt-1">Vaishali Nagar, Jaipur</p>
              </div>
            </div>
          </div>

          {/* Column 2: WhatsApp Screenshot */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[var(--border)] shadow-sm bg-[#EFEAE2] overflow-hidden">
              <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">A</div>
                <div>
                  <p className="text-white text-sm font-semibold">Amit (Customer)</p>
                  <p className="text-white/70 text-[0.65rem]">online</p>
                </div>
              </div>
              <div className="p-4 space-y-4 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-cover">
                <div className="bg-white p-3 rounded-lg rounded-tl-none w-[85%] shadow-sm relative">
                  <p className="text-sm text-gray-800 leading-snug">Bhaiya, RO installation is done. Technician was very polite and left the kitchen perfectly clean. Water tastes great now! Thanks! 🙏</p>
                  <span className="text-[0.6rem] text-gray-400 absolute bottom-1 right-2">14:30</span>
                  <div className="h-3"></div>
                </div>
                <div className="bg-[#DCF8C6] p-3 rounded-lg rounded-tr-none w-[75%] shadow-sm relative ml-auto">
                  <p className="text-sm text-gray-800 leading-snug">Thank you Amit ji! Glad you're happy with the service. Let us know if you need anything else.</p>
                  <span className="text-[0.6rem] text-gray-400 absolute bottom-1 right-2 flex items-center gap-1">14:45 <span className="text-blue-500">✓✓</span></span>
                  <div className="h-3"></div>
                </div>
              </div>
            </div>
            
            <div className="card-base p-6 border-t-4 border-t-amber-400 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">N</div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--fg)]">Neha Singh</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-sm text-[var(--fg)] leading-relaxed">
                "I was confused between Havells and Crompton cooler. They guided me perfectly based on my room size. Prices are better than Amazon. Delivery was fast."
              </p>
            </div>
          </div>

          {/* Column 3: Installation & Google Review */}
          <div className="space-y-6">
             <div className="relative group overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm bg-white">
              <img src="/api/placeholder/400/400" alt="RO Installation" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <p className="text-white text-sm font-semibold flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> RO Installation</p>
                <p className="text-white/70 text-xs mt-1">Malviya Nagar, Jaipur</p>
              </div>
            </div>

            <div className="card-base p-6 border-t-4 border-t-amber-400 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">V</div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--fg)]">Vikas Kumar</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-sm text-[var(--fg)] leading-relaxed">
                "Bought a 4-burner gas stove. Excellent build quality and they gave a very good discount. The showroom experience was fantastic."
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
