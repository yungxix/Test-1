import { useState } from 'react';
import { Sparkles, Quote, BookOpen, ArrowRight, X, Calendar, Clock } from 'lucide-react';
import { PRESS_QUOTES, JOURNAL_ARTICLES } from '../data/pressData';
import { TESTIMONIALS } from '../data/servicesData';
import { JournalArticle } from '../types';

export function PressAndAccolades() {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  return (
    <section id="press" className="py-24 sm:py-32 bg-[#F4F1EA] text-[#1C1917] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#9E7A4A] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>International Acclaim & Wisdom</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-[#1C1917] tracking-tight mb-5 leading-tight">
            Praised by Vogue, Tatler & <br />
            <span className="italic font-normal">Discerning Global Hosts</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Consistently ranked among the world’s foremost luxury wedding and party planners by international editorial authorities.
          </p>
        </div>

        {/* Editorial Press Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {PRESS_QUOTES.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FAF9F5] p-6 sm:p-7 rounded-lg border border-[#E0D9CC] shadow-xs flex flex-col justify-between hover:border-[#9E7A4A] transition-colors"
            >
              <div>
                <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-[#9E7A4A] bg-[#F4F1EA] px-2.5 py-1 rounded inline-block mb-3">
                  {item.badge}
                </span>
                <p className="font-serif italic text-stone-700 text-sm leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="border-t border-[#E8E4D9] pt-3 flex items-center justify-between text-xs">
                <span className="font-serif font-semibold text-[#1C1917] tracking-wide">
                  {item.publication}
                </span>
                <span className="text-[#78716C] text-[11px] font-light">{item.year}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Client Praises Carousel / Grid */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-normal">
              Private Praises & Testimonials
            </h3>
            <p className="text-xs uppercase tracking-widest text-[#78716C] mt-1">
              Reflections from our celebrated couples and Family Offices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-[#FAF9F5] p-8 rounded-lg border border-[#E0D9CC] shadow-sm relative flex flex-col justify-between"
              >
                <Quote className="w-8 h-8 text-[#C5A880]/30 absolute top-6 right-6 pointer-events-none" />
                <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed mb-6">
                  "{t.quote}"
                </p>

                <div className="border-t border-[#E8E4D9] pt-4 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-[#1C1917]">{t.author}</div>
                    <div className="text-[11px] text-stone-500 font-light">{t.roleOrEvent}</div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-[#9E7A4A] bg-[#F4F1EA] px-2 py-1 rounded">
                    {t.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The Journal Editorial Preview */}
        <div className="border-t border-[#E0D9CC] pt-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#9E7A4A] font-semibold mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>The Sarah Haywood Journal</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-4xl text-[#1C1917] font-normal">
                Essays on High-Society Entertaining
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ARTICLES.map((article) => (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="group bg-[#FAF9F5] rounded-lg overflow-hidden border border-[#E0D9CC] hover:border-[#9E7A4A] transition-all duration-300 shadow-xs hover:shadow-lg cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-xs text-[#E8D5B5] text-[9px] uppercase tracking-widest px-2.5 py-1 rounded">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center space-x-3 text-[10px] uppercase tracking-wider text-[#78716C] mb-2">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {article.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl text-[#1C1917] font-normal leading-snug group-hover:text-[#9E7A4A] transition-colors mb-3">
                      {article.title}
                    </h4>

                    <p className="text-stone-600 text-xs font-light line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center text-xs uppercase tracking-[0.2em] font-medium text-[#1C1917] group-hover:text-[#9E7A4A]">
                  <span>Read Full Essay</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          id="journal-article-modal"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#FAF9F5] text-[#1C1917] rounded-lg shadow-2xl overflow-hidden my-8 border border-[#E0D9CC]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-64 sm:h-72 overflow-hidden relative">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E8D5B5] bg-black/50 px-3 py-1 rounded">
                  {selectedArticle.category} • {selectedArticle.date}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal mt-2 leading-snug">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-5 text-stone-700 text-sm sm:text-base font-light leading-relaxed">
              <p className="font-serif italic text-lg text-stone-900 border-l-2 border-[#9E7A4A] pl-4 py-1">
                {selectedArticle.excerpt}
              </p>
              {selectedArticle.content.map((par, i) => (
                <p key={i}>{par}</p>
              ))}

              <div className="pt-6 border-t border-[#E8E4D9] flex items-center justify-between">
                <span className="font-serif italic text-xs text-[#78716C]">
                  Written by Sarah Haywood Atelier London
                </span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 bg-[#1C1917] text-white text-xs uppercase tracking-widest rounded hover:bg-[#9E7A4A] transition-colors cursor-pointer"
                >
                  Close Essay
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
