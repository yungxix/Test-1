import { useState } from 'react';
import { Sparkles, ArrowUpRight, MapPin, Users, Calendar, Eye } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { PortfolioItem, EventCategory } from '../types';

interface PortfolioGalleryProps {
  onSelectItem: (item: PortfolioItem) => void;
}

export function PortfolioGallery({ onSelectItem }: PortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');

  const categories: { id: EventCategory; label: string }[] = [
    { id: 'all', label: 'All Works' },
    { id: 'palaces-estates', label: 'Private Estates & Palaces' },
    { id: 'destination-coastal', label: 'Destination & Coastal' },
    { id: 'historic-stately', label: 'Historic Stately Homes' },
    { id: 'winter-galas', label: 'Winter Galas & Alpine' },
    { id: 'intimate-royal', label: 'Intimate Royal Celebrations' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#FAF9F5] text-[#1C1917] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#9E7A4A] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Portfolio Archive</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#1C1917] font-light tracking-tight mb-5 leading-tight">
            Architectural Splendor & <br />
            <span className="italic font-normal">Unforgettable Evenings</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Each celebration is an unrepeatable commission. We design, engineer, and orchestrate landmark productions for discerning private clients, sovereign families, and cultural leaders.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-14">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`portfolio-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C1917] text-[#FAF9F5] shadow-sm'
                    : 'bg-[#F4F1EA] text-[#57534E] hover:bg-[#EAE6DC] hover:text-[#1C1917]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              id={`portfolio-card-${item.id}`}
              onClick={() => onSelectItem(item)}
              className="group bg-[#FAF9F5] rounded-md overflow-hidden border border-[#E8E4D9] hover:border-[#C5A880] transition-all duration-500 hover:shadow-xl cursor-pointer flex flex-col justify-between"
            >
              {/* Image Container with Editorial Zoom */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-stone-900">
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover object-center img-editorial group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="text-[9px] uppercase tracking-[0.25em] bg-black/60 backdrop-blur-md text-[#E8D5B5] px-3 py-1 rounded font-medium border border-white/10">
                    {item.categoryLabel}
                  </span>

                  <span className="text-[10px] uppercase tracking-widest text-white/80 bg-black/40 px-2.5 py-1 rounded backdrop-blur-sm">
                    {item.year}
                  </span>
                </div>

                {/* Bottom Overlay on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                  <div className="flex items-center text-xs text-[#E8D5B5] mb-1 font-light">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-[#C5A880]" />
                    <span className="tracking-wider">{item.location}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-normal leading-snug group-hover:text-[#E8D5B5] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="font-serif italic text-sm text-[#78716C] mb-2">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-stone-600 font-light line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                {/* Palette & Metrics */}
                <div className="pt-4 border-t border-[#EAE6DC] flex items-center justify-between">
                  {/* Palette Preview Swatches */}
                  <div className="flex items-center space-x-1.5" title="Celebration Palette">
                    {item.designPalette.slice(0, 4).map((pal, pIdx) => (
                      <span
                        key={pIdx}
                        className="w-3.5 h-3.5 rounded-full border border-stone-300 shadow-xs"
                        style={{ backgroundColor: pal.hex }}
                      />
                    ))}
                    <span className="text-[9px] uppercase tracking-widest text-[#78716C] ml-1">
                      Palette
                    </span>
                  </div>

                  {/* View Details Prompt */}
                  <div className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-[#1C1917] group-hover:text-[#9E7A4A] transition-colors">
                    <span>Explore</span>
                    <ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#9E7A4A]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-[#F4F1EA] border border-[#E0D9CC] rounded-lg p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl text-center lg:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-normal mb-2">
              Private Archives & Confidential Commissions
            </h3>
            <p className="text-stone-600 text-sm font-light leading-relaxed">
              In accordance with our client privacy pledge, a substantial portion of our royal, sovereign, and celebrity commissions remain strictly unphotographed and offline. Private portfolio dossiers are presented during confidential Mayfair consultations.
            </p>
          </div>

          <div className="flex-shrink-0">
            <span className="inline-flex items-center text-xs uppercase tracking-[0.2em] text-[#9E7A4A] font-semibold bg-[#FAF9F5] px-5 py-3 rounded border border-[#E0D9CC]">
              100% Confidential Protocol
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
