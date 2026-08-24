import { useState } from 'react';
import { Sparkles, MapPin, ArrowRight } from 'lucide-react';

interface DestinationsSectionProps {
  onSelectDestination: (destName: string) => void;
}

const DESTINATIONS = [
  {
    id: 'lake-como',
    name: 'Lake Como & The Italian Lakes',
    region: 'Italy',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Private Villa Buyouts & Wooden Riva Transfers',
    description: 'Cliffside vows overlooking shimmering alpine waters, 50-metre lakeside mirrored banquet tables, and vintage steamship charter receptions.'
  },
  {
    id: 'cotswolds-estates',
    name: 'The Cotswolds & Private Estates',
    region: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Architectural Glasshouses & British Stately Splendor',
    description: '1,500m² clear-span glass conservatories erected over ancient lawns with indoor living English woodland canopies.'
  },
  {
    id: 'french-riviera',
    name: 'French Riviera & Cap d’Antibes',
    region: 'France',
    image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Haute Côte d’Azur Glamour & Floating Sea Stages',
    description: 'Sunset aperitivos at legendary seaside pavilions, floating acrylic dancefloors over illuminated heated seawater pools, and yacht flotillas.'
  },
  {
    id: 'venice-palazzos',
    name: 'Venetian Grand Canal Palazzos',
    region: 'Italy',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Renaissance Fresco Ballrooms & Masked Galas',
    description: 'Thousands of beeswax candles, floating arrival pontoons over the Grand Canal, and synchronized baroque firework overtures.'
  },
  {
    id: 'london-landmarks',
    name: 'London Palaces & Historic Halls',
    region: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Christopher Wren Architecture & Royal Warrant Banquets',
    description: 'Incomparable British pedigree in Grade-I listed crown jewels with Household Cavalry heralds and 6-metre floral arbors.'
  },
  {
    id: 'swiss-alps',
    name: 'St. Moritz & Alpine Enclaves',
    region: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Heated Glass Pavilions & Starlight Sleigh Galas',
    description: 'Triple-insulated alpine glass palaces overlooking frozen lakes with cashmere blankets, fur-lined sleighs, and ice champagne bars.'
  }
];

export function DestinationsSection({ onSelectDestination }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="py-24 sm:py-32 bg-[#FAF9F5] text-[#1C1917] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#9E7A4A] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Global Atelier Horizons</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-[#1C1917] tracking-tight mb-5 leading-tight">
            The World’s Most <br />
            <span className="italic font-normal">Exquisite Coordinates</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            From the shores of Lake Como to the historic palaces of Mayfair and private French châteaux, our London team commands seasoned production crews and diplomatic access across four continents.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onSelectDestination(dest.name)}
              className="group relative rounded-lg overflow-hidden bg-stone-900 border border-[#E0D9CC] hover:border-[#9E7A4A] transition-all duration-500 shadow-md hover:shadow-xl cursor-pointer flex flex-col justify-end min-h-[380px]"
            >
              {/* Background Image */}
              <img
                src={dest.image}
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover object-center img-editorial group-hover:scale-108"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Destination Card Content */}
              <div className="relative z-10 p-6 sm:p-7 text-white space-y-2">
                <div className="flex items-center space-x-1.5 text-[#E8D5B5] text-[10px] uppercase tracking-[0.22em] font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>{dest.region}</span>
                </div>

                <h3 className="font-serif text-2xl font-normal group-hover:text-[#E8D5B5] transition-colors leading-tight">
                  {dest.name}
                </h3>

                <p className="font-serif italic text-xs text-stone-300">
                  {dest.tagline}
                </p>

                <p className="text-xs text-stone-400 font-light line-clamp-2 pt-1 leading-relaxed">
                  {dest.description}
                </p>

                <div className="pt-3 flex items-center text-xs uppercase tracking-[0.2em] text-[#E8D5B5] group-hover:text-white font-medium">
                  <span>Commission in this Destination</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
