import { useState } from 'react';
import { Sparkles, Check, ArrowRight, ShieldCheck, Compass, Wine, Music, Building2 } from 'lucide-react';
import { SERVICES } from '../data/servicesData';

interface ServicesAtelierProps {
  onOpenInquiry: () => void;
}

export function ServicesAtelier({ onOpenInquiry }: ServicesAtelierProps) {
  const [activeServiceId, setActiveServiceId] = useState(SERVICES[0].id);

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  const serviceIcons = [
    { id: 'full-scale-production', icon: Building2 },
    { id: 'creative-direction', icon: Sparkles },
    { id: 'destination-concierge', icon: Compass },
    { id: 'gastronomy-entertainment', icon: Wine },
    { id: 'discretion-family-office', icon: ShieldCheck }
  ];

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#1C1917] text-[#FAF9F5] relative overflow-hidden">
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A880]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C5A880]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Sarah Haywood Atelier</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#FAF9F5] font-light tracking-tight mb-5 leading-tight">
            Spatial Mastery, <br />
            <span className="italic font-normal text-[#E8D5B5]">Sensory Artistry & Precision</span>
          </h2>

          <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed max-w-2xl">
            We operate at the rare intersection of high-concept architectural design and military-grade event logistics. Every commission is curated exclusively for one host.
          </p>
        </div>

        {/* Interactive Service Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Service Selector Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeServiceId;
              const IconComp = serviceIcons.find((item) => item.id === service.id)?.icon || Sparkles;

              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left p-5 rounded-md border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? 'bg-[#282420] border-[#C5A880] text-white shadow-lg'
                      : 'bg-[#221F1C] border-[#36322E] text-stone-300 hover:border-stone-500 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div
                      className={`p-2 rounded transition-colors ${
                        isSelected ? 'bg-[#C5A880] text-[#1C1917]' : 'bg-[#2E2A26] text-[#C5A880] group-hover:bg-[#3D3833]'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base sm:text-lg font-medium leading-snug">
                        {service.title}
                      </h4>
                      <p className="text-[10px] uppercase tracking-wider text-stone-400 mt-0.5">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      isSelected ? 'text-[#C5A880] translate-x-1' : 'text-stone-500 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Service Feature Showcase */}
          <div className="lg:col-span-8 bg-[#24201D] border border-[#3D3833] rounded-lg p-6 sm:p-8 md:p-10 shadow-2xl flex flex-col justify-between">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block mb-2">
                  Atelier Discipline
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-4 leading-tight">
                  {activeService.title}
                </h3>
                <p className="text-stone-300 text-sm font-light leading-relaxed">
                  {activeService.overview}
                </p>
              </div>

              {/* Service Imagery */}
              <div className="h-64 sm:h-72 rounded-md overflow-hidden relative border border-[#443D37]">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover object-center scale-100 hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                <div className="absolute bottom-3 left-3 right-3 text-[11px] text-stone-200 bg-black/60 backdrop-blur-xs p-2 rounded">
                  {activeService.tagline}
                </div>
              </div>
            </div>

            {/* Deliverables List */}
            <div className="border-t border-[#38332E] pt-6 mb-8">
              <h4 className="text-xs uppercase tracking-[0.22em] text-[#E8D5B5] font-medium mb-4">
                What the Atelier Delivers
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeService.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start text-xs sm:text-sm text-stone-300 leading-relaxed">
                    <div className="p-0.5 bg-[#C5A880]/20 rounded text-[#C5A880] mr-2.5 mt-0.5 flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bespoke Quote & CTA Footer */}
            <div className="bg-[#1C1917] p-5 rounded border border-[#38332E] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-stone-300 italic font-serif max-w-lg text-center sm:text-left">
                "{activeService.bespokeCallout}"
              </div>

              <button
                id="service-inquire-btn"
                onClick={onOpenInquiry}
                className="w-full sm:w-auto flex-shrink-0 px-6 py-3 bg-[#FAF9F5] hover:bg-[#E8D5B5] text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium rounded transition-colors cursor-pointer"
              >
                Inquire on this Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
