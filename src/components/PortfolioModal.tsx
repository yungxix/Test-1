import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Users, Clock, Award, Sparkles, Send } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onCommissionSimilar: (item: PortfolioItem) => void;
}

export function PortfolioModal({ item, onClose, onCommissionSimilar }: PortfolioModalProps) {
  if (!item) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const allImages = [item.coverImage, ...item.galleryImages];

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % allImages.length);
  };

  return (
    <div
      id="portfolio-case-study-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-start justify-center p-2 sm:p-4 md:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF9F5] text-[#1C1917] rounded-lg shadow-2xl overflow-hidden my-6 border border-[#E0D9CC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-portfolio-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 bg-black/60 hover:bg-black text-white rounded-full transition-all cursor-pointer shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Gallery Slider */}
        <div className="relative h-[320px] sm:h-[460px] md:h-[520px] bg-black overflow-hidden group">
          <img
            src={allImages[activeImageIndex]}
            alt={`${item.title} image ${activeImageIndex + 1}`}
            className="w-full h-full object-cover object-center transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

          {/* Slider Controls */}
          {allImages.length > 1 && (
            <>
              <button
                id="modal-prev-image-btn"
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all cursor-pointer"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                id="modal-next-image-btn"
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all cursor-pointer"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Slide thumbnails */}
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between z-20">
            <div className="flex space-x-2 overflow-x-auto pb-1 max-w-[70%]">
              {allImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-14 h-10 rounded overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                    idx === activeImageIndex ? 'border-[#C5A880] scale-105' : 'border-white/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

            <span className="text-white text-xs uppercase tracking-widest bg-black/60 px-3 py-1 rounded">
              {activeImageIndex + 1} / {allImages.length}
            </span>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="p-6 sm:p-8 md:p-10 space-y-8">
          {/* Header Metadata */}
          <div className="border-b border-[#E8E4D9] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <span className="inline-flex items-center text-[10px] uppercase tracking-[0.25em] text-[#9E7A4A] font-semibold bg-[#F4F1EA] px-3 py-1 rounded">
                <Sparkles className="w-3 h-3 mr-1.5" />
                {item.categoryLabel}
              </span>
              <span className="text-xs uppercase tracking-widest text-[#78716C]">
                Archive No. {item.id.toUpperCase()} • Year {item.year}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1C1917] font-normal leading-tight mb-2">
              {item.title}
            </h2>
            <p className="font-serif italic text-lg sm:text-xl text-[#78716C]">
              {item.subtitle}
            </p>

            {/* Fast facts bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-4 border-t border-[#E8E4D9]/60 text-xs">
              <div className="flex items-center text-[#57534E]">
                <MapPin className="w-4 h-4 mr-2 text-[#9E7A4A] flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#A8A29E]">Location</div>
                  <div className="font-medium text-[#1C1917]">{item.location}</div>
                </div>
              </div>

              <div className="flex items-center text-[#57534E]">
                <Users className="w-4 h-4 mr-2 text-[#9E7A4A] flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#A8A29E]">Guest Count</div>
                  <div className="font-medium text-[#1C1917]">{item.guestCount} Attendees</div>
                </div>
              </div>

              <div className="flex items-center text-[#57534E]">
                <Clock className="w-4 h-4 mr-2 text-[#9E7A4A] flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#A8A29E]">Duration</div>
                  <div className="font-medium text-[#1C1917]">{item.duration}</div>
                </div>
              </div>

              <div className="flex items-center text-[#57534E]">
                <Award className="w-4 h-4 mr-2 text-[#9E7A4A] flex-shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#A8A29E]">Venue / Estate</div>
                  <div className="font-medium text-[#1C1917] truncate">{item.venue}</div>
                </div>
              </div>
            </div>
          </div>

          {/* The Story & Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-xs uppercase tracking-[0.25em] text-[#9E7A4A] font-semibold mb-3">
                  The Celebration Narrative
                </h3>
                <p className="text-stone-700 text-base leading-relaxed font-light">
                  {item.story}
                </p>
              </div>

              {/* Architectural Engineering Highlights */}
              <div className="bg-[#F4F1EA] p-6 rounded-md border border-[#E0D9CC]">
                <h4 className="text-xs uppercase tracking-[0.22em] text-[#1C1917] font-semibold mb-3 flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-2 text-[#9E7A4A]" />
                  Spatial Architecture & Structural Engineering
                </h4>
                <ul className="space-y-2.5">
                  {item.architecturalHighlights.map((hl, i) => (
                    <li key={i} className="flex items-start text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9E7A4A] mt-2 mr-2.5 flex-shrink-0" />
                      {hl}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gastronomy Notes if available */}
              {item.gastronomyNotes && (
                <div>
                  <h4 className="text-xs uppercase tracking-[0.22em] text-[#9E7A4A] font-semibold mb-2">
                    Haute Gastronomy & Sommelier Curation
                  </h4>
                  <p className="text-stone-600 text-sm italic font-serif leading-relaxed">
                    "{item.gastronomyNotes}"
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar Details: Palette, Stats, Quote */}
            <div className="space-y-6">
              {/* Color & Material Palette */}
              <div className="bg-[#FAF9F5] p-5 rounded-md border border-[#E0D9CC]">
                <h4 className="text-xs uppercase tracking-[0.22em] text-[#1C1917] font-semibold mb-3">
                  Design & Material Palette
                </h4>
                <div className="space-y-2.5">
                  {item.designPalette.map((col, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2.5">
                        <span
                          className="w-5 h-5 rounded-full border border-stone-300 shadow-sm"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span className="font-medium text-[#292524]">{col.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-[#78716C] uppercase bg-[#EAE6DC] px-1.5 py-0.5 rounded">
                        {col.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Stats */}
              {item.stats && (
                <div className="bg-[#F4F1EA] p-5 rounded-md border border-[#E0D9CC]">
                  <h4 className="text-xs uppercase tracking-[0.22em] text-[#1C1917] font-semibold mb-3">
                    Production Metrics
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {item.stats.map((st, i) => (
                      <div key={i} className="border-b border-[#DCD6C8] pb-2">
                        <div className="text-[10px] uppercase tracking-wider text-[#78716C]">{st.label}</div>
                        <div className="font-semibold text-xs text-[#1C1917] mt-0.5">{st.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Client Quote */}
              {item.clientQuote && (
                <div className="p-4 bg-[#1C1917] text-[#FAF9F5] rounded-md">
                  <p className="font-serif italic text-xs leading-relaxed text-[#EDE8DC] mb-2">
                    "{item.clientQuote.quote}"
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-[#C5A880] text-right font-medium">
                    — {item.clientQuote.author}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Action Footer */}
          <div className="border-t border-[#E8E4D9] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#78716C]">
              {item.featuredPress && (
                <span className="font-serif italic text-[#1C1917]">
                  {item.featuredPress}
                </span>
              )}
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                id="modal-commission-btn"
                onClick={() => {
                  onCommissionSimilar(item);
                  onClose();
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center px-6 py-3 bg-[#1C1917] hover:bg-[#9E7A4A] text-[#FAF9F5] text-xs uppercase tracking-[0.22em] font-medium rounded transition-all duration-300 cursor-pointer shadow-md"
              >
                <Send className="w-3.5 h-3.5 mr-2" />
                Commission Similar Celebration
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
