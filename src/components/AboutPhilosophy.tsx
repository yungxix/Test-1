import { Sparkles, Shield, Award, Crown, Compass, HeartHandshake } from 'lucide-react';

interface AboutPhilosophyProps {
  onOpenInquiry: () => void;
}

export function AboutPhilosophy({ onOpenInquiry }: AboutPhilosophyProps) {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FAF9F5] text-[#1C1917] relative border-t border-[#E8E4D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Portrait & Visual Artistry */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-lg overflow-hidden border border-[#E0D9CC] shadow-2xl bg-stone-900">
              <img
                src="https://images.unsplash.com/photo-1544077960-604201fe74bc?q=80&w=1200&auto=format&fit=crop"
                alt="Sarah Haywood London Atelier Direction"
                className="w-full h-[480px] sm:h-[560px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#E8D5B5] font-semibold">
                  Founder & Creative Director
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-light mt-1">
                  Sarah Haywood
                </h3>
                <p className="font-serif italic text-xs text-stone-300 mt-1">
                  "We do not decorate rooms; we architect unforgettable human memories."
                </p>
              </div>
            </div>

            {/* Decorative Gold Accent Badge */}
            <div className="absolute -bottom-5 -right-5 hidden sm:flex bg-[#1C1917] text-[#FAF9F5] p-5 rounded-lg border border-[#C5A880] shadow-xl max-w-xs items-center space-x-3">
              <Crown className="w-8 h-8 text-[#C5A880] flex-shrink-0" />
              <div className="text-[11px] leading-snug">
                <strong className="block font-serif text-sm text-[#E8D5B5]">Mayfair Atelier</strong>
                Operating globally with royal and high-society discretion since 1999.
              </div>
            </div>
          </div>

          {/* Right Column: Philosophy & Heritage */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#9E7A4A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Philosophy & Pedigree</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#1C1917] tracking-tight leading-tight">
              The Architecture of Emotion & <br />
              <span className="italic font-normal">Understated British Elegance</span>
            </h2>

            <p className="text-stone-700 text-base font-light leading-relaxed">
              Based in Mayfair, London, Sarah Haywood is internationally acclaimed as the definitive authority in luxury wedding planning and multi-day high-society celebrations.
            </p>

            <p className="text-stone-600 text-sm font-light leading-relaxed">
              With a background in television broadcasting and large-scale live productions, Sarah brings an instinctive understanding of spatial choreography, dramatic pacing, and sensory impact. Every marquee we engineer, every floral arch we commission, and every musical overture we schedule is calibrated to evoke awe while maintaining effortless warmth and intimacy.
            </p>

            {/* Four Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-[#F4F1EA] rounded border border-[#E0D9CC]">
                <div className="flex items-center text-xs font-semibold text-[#1C1917] mb-1">
                  <Shield className="w-4 h-4 mr-2 text-[#9E7A4A]" />
                  Absolute Discretion
                </div>
                <p className="text-[11px] text-stone-600 font-light leading-relaxed">
                  Strict NDAs and confidential protocol for sovereign families and public figures.
                </p>
              </div>

              <div className="p-4 bg-[#F4F1EA] rounded border border-[#E0D9CC]">
                <div className="flex items-center text-xs font-semibold text-[#1C1917] mb-1">
                  <Compass className="w-4 h-4 mr-2 text-[#9E7A4A]" />
                  Spatial Engineering
                </div>
                <p className="text-[11px] text-stone-600 font-light leading-relaxed">
                  Clear-span architectural glasshouses and custom environmental controls on blank private estates.
                </p>
              </div>

              <div className="p-4 bg-[#F4F1EA] rounded border border-[#E0D9CC]">
                <div className="flex items-center text-xs font-semibold text-[#1C1917] mb-1">
                  <Award className="w-4 h-4 mr-2 text-[#9E7A4A]" />
                  Haute Sensory Design
                </div>
                <p className="text-[11px] text-stone-600 font-light leading-relaxed">
                  Bespoke room fragrances distilled in Grasse, heirloom porcelain, and custom couture florals.
                </p>
              </div>

              <div className="p-4 bg-[#F4F1EA] rounded border border-[#E0D9CC]">
                <div className="flex items-center text-xs font-semibold text-[#1C1917] mb-1">
                  <HeartHandshake className="w-4 h-4 mr-2 text-[#9E7A4A]" />
                  5-Star Guest Concierge
                </div>
                <p className="text-[11px] text-stone-600 font-light leading-relaxed">
                  Private aviation handling, 5-star hotel takeovers, and seamless multi-day guest journeys.
                </p>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="pt-4">
              <button
                onClick={onOpenInquiry}
                className="px-8 py-3.5 bg-[#1C1917] hover:bg-[#9E7A4A] text-white text-xs uppercase tracking-[0.22em] font-medium rounded transition-all duration-300 cursor-pointer shadow-md"
              >
                Schedule Private Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
