import { useState, type FormEvent } from 'react';
import { Sparkles, Compass, Palette, Calendar, MapPin, Users, ArrowRight, Loader2, Wand2, Send, Check } from 'lucide-react';
import { AiVisionResult } from '../types';

interface AiVisionArchitectProps {
  onApplyToInquiry: (conceptData: {
    eventType: string;
    destination: string;
    guestCount: string;
    visionNotes: string;
  }) => void;
}

export function AiVisionArchitect({ onApplyToInquiry }: AiVisionArchitectProps) {
  const [eventType, setEventType] = useState('Multi-Day Luxury Wedding');
  const [destination, setDestination] = useState('Lake Como & Historic Italian Villa');
  const [guestCount, setGuestCount] = useState('180 VIP Guests');
  const [season, setSeason] = useState('Late Spring / Early Summer');
  const [aestheticTone, setAestheticTone] = useState('Botanical Glasshouse, Candlelit Opulence & Understated British Elegance');
  const [visionNotes, setVisionNotes] = useState('Private boat arrivals, 5-course Michelin-inspired al fresco banquet, and synchronized midnight fireworks over the water.');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiVisionResult | null>(null);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const handleGenerateConcept = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/ai/vision-atelier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          destination,
          guestCount,
          season,
          aestheticKeywords: aestheticTone,
          visionDetails: visionNotes
        })
      });

      const data = await res.json();
      if (data.concept) {
        setResult(data.concept);
      }
    } catch (err) {
      console.error('Failed to generate AI concept:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <section id="vision-architect" className="py-24 sm:py-32 bg-[#F4F1EA] text-[#1C1917] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#9E7A4A] font-semibold mb-3">
            <Wand2 className="w-3.5 h-3.5" />
            <span>Interactive Atelier Studio</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-[#1C1917] tracking-tight mb-5 leading-tight">
            The Bespoke Atmosphere <br />
            <span className="italic font-normal">& Palette Architect</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Enter your destination, seasonal rhythm, and aesthetic aspirations. Our bespoke AI Atelier engine crafts a tailored Sarah Haywood conceptual blueprint complete with exact material swatches, spatial engineering, and a 3-day narrative flow.
          </p>
        </div>

        {/* Studio Form & Results Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Form: Concept Parameters */}
          <div className="lg:col-span-5 bg-[#FAF9F5] p-6 sm:p-8 rounded-lg border border-[#E0D9CC] shadow-sm">
            <h3 className="font-serif text-xl sm:text-2xl text-[#1C1917] font-medium mb-6 pb-4 border-b border-[#E8E4D9] flex items-center">
              <Compass className="w-5 h-5 mr-2.5 text-[#9E7A4A]" />
              Event Vision Parameters
            </h3>

            <form onSubmit={handleGenerateConcept} className="space-y-4 text-xs">
              {/* Event Type */}
              <div>
                <label className="block uppercase tracking-[0.18em] text-[10px] font-semibold text-[#57534E] mb-1.5">
                  Celebration Type
                </label>
                <select
                  id="ai-event-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full p-3 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                >
                  <option value="Multi-Day Luxury Wedding">Multi-Day Luxury Wedding</option>
                  <option value="Private Estate Stately Wedding">Private Estate Stately Wedding</option>
                  <option value="Milestone Gala & Birthday Ball">Milestone Gala & Birthday Ball</option>
                  <option value="Destination Villa Celebration">Destination Villa Celebration</option>
                  <option value="Intimate Sovereign / Royal Gathering">Intimate Sovereign / Royal Gathering</option>
                </select>
              </div>

              {/* Destination */}
              <div>
                <label className="block uppercase tracking-[0.18em] text-[10px] font-semibold text-[#57534E] mb-1.5">
                  Destination / Setting
                </label>
                <select
                  id="ai-destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full p-3 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                >
                  <option value="Lake Como & Historic Italian Villa">Lake Como & Historic Italian Villa</option>
                  <option value="Cotswolds Private 800-Acre Stately Estate">Cotswolds Private 800-Acre Stately Estate</option>
                  <option value="French Riviera & Cap d'Antibes Seaside">French Riviera & Cap d'Antibes Seaside</option>
                  <option value="Venetian Grand Canal Renaissance Palazzo">Venetian Grand Canal Renaissance Palazzo</option>
                  <option value="St. Moritz Engadin Alpine Valley">St. Moritz Engadin Alpine Valley</option>
                  <option value="London Landmark (Royal Hospital / Historic Hall)">London Landmark (Royal Hospital / Historic Hall)</option>
                  <option value="Scottish Highlands Private Castle Takeover">Scottish Highlands Private Castle Takeover</option>
                </select>
              </div>

              {/* Guest Count & Season */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase tracking-[0.18em] text-[10px] font-semibold text-[#57534E] mb-1.5">
                    Projected Guests
                  </label>
                  <select
                    id="ai-guest-count"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full p-3 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                  >
                    <option value="Intimate (< 60 Guests)">Intimate (&lt; 60 Guests)</option>
                    <option value="120-180 VIP Guests">120-180 VIP Guests</option>
                    <option value="200-350 International Guests">200-350 International Guests</option>
                    <option value="400+ Grand Gala Guests">400+ Grand Gala Guests</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase tracking-[0.18em] text-[10px] font-semibold text-[#57534E] mb-1.5">
                    Preferred Season
                  </label>
                  <select
                    id="ai-season"
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="w-full p-3 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                  >
                    <option value="Late Spring (May / June)">Late Spring (May / June)</option>
                    <option value="High Summer (July / August)">High Summer (July / August)</option>
                    <option value="Early Autumn Harvest (Sept / Oct)">Early Autumn Harvest (Sept / Oct)</option>
                    <option value="Alpine Winter Starlight (Dec / Feb)">Alpine Winter Starlight (Dec / Feb)</option>
                  </select>
                </div>
              </div>

              {/* Aesthetic Keywords */}
              <div>
                <label className="block uppercase tracking-[0.18em] text-[10px] font-semibold text-[#57534E] mb-1.5">
                  Aesthetic Mood & Key Elements
                </label>
                <input
                  id="ai-aesthetic-input"
                  type="text"
                  value={aestheticTone}
                  onChange={(e) => setAestheticTone(e.target.value)}
                  className="w-full p-3 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                  placeholder="e.g. Baroque gold, architectural glasshouse, candlelight"
                />
              </div>

              {/* Bespoke Vision Notes */}
              <div>
                <label className="block uppercase tracking-[0.18em] text-[10px] font-semibold text-[#57534E] mb-1.5">
                  Bespoke Notes / Signature Moments
                </label>
                <textarea
                  id="ai-notes-input"
                  rows={3}
                  value={visionNotes}
                  onChange={(e) => setVisionNotes(e.target.value)}
                  className="w-full p-3 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A] resize-none"
                  placeholder="Describe your dream elements (e.g. Riva boat arrivals, live philharmonic orchestra, bespoke scent)..."
                />
              </div>

              {/* Submit CTA */}
              <button
                id="generate-concept-btn"
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3.5 bg-[#1C1917] hover:bg-[#9E7A4A] text-[#FAF9F5] text-xs uppercase tracking-[0.22em] font-medium rounded transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin text-[#E8D5B5]" />
                    Architecting Atmosphere Blueprint...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 text-[#E8D5B5]" />
                    Generate Atelier Concept
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Display: Generated Concept Dossier */}
          <div className="lg:col-span-7">
            {result ? (
              <div
                id="ai-result-dossier"
                className="bg-[#FAF9F5] p-6 sm:p-8 rounded-lg border border-[#C5A880]/60 shadow-lg space-y-6 animate-fadeIn"
              >
                {/* Dossier Header */}
                <div className="border-b border-[#E8E4D9] pb-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.25em] bg-[#F4F1EA] text-[#9E7A4A] font-semibold px-3 py-1 rounded">
                      Sarah Haywood Curated Concept
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#78716C]">
                      Atelier Blueprint
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-normal mt-1 leading-snug">
                    {result.conceptTitle}
                  </h3>
                  <p className="text-stone-700 text-sm font-light mt-3 leading-relaxed">
                    {result.atmosphereSynopsis}
                  </p>
                </div>

                {/* 4-Color Swatch Palette */}
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-[#1C1917] font-semibold mb-3 flex items-center">
                    <Palette className="w-3.5 h-3.5 mr-2 text-[#9E7A4A]" />
                    Bespoke Material & Tonal Palette
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {result.aestheticPalette.map((col, idx) => (
                      <div
                        key={idx}
                        onClick={() => copyHex(col.hex)}
                        className="bg-[#F4F1EA] p-3 rounded border border-[#E0D9CC] flex flex-col justify-between hover:border-[#9E7A4A] transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className="w-6 h-6 rounded-full border border-stone-300 shadow-sm"
                            style={{ backgroundColor: col.hex }}
                          />
                          <span className="text-[9px] font-mono uppercase text-[#78716C] bg-white px-1.5 py-0.5 rounded border border-stone-200">
                            {copiedColor === col.hex ? 'Copied' : col.hex}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-xs text-[#1C1917] leading-tight">
                            {col.colorName}
                          </div>
                          <div className="text-[10px] text-stone-500 mt-1 line-clamp-2 leading-snug">
                            {col.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture & Floral Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-[#F4F1EA] p-4 rounded border border-[#E0D9CC]">
                    <div className="text-[10px] uppercase tracking-wider text-[#9E7A4A] font-semibold mb-1.5">
                      Spatial & Temporary Architecture
                    </div>
                    <p className="text-stone-700 leading-relaxed font-light">
                      {result.spatialArchitecture}
                    </p>
                  </div>

                  <div className="bg-[#F4F1EA] p-4 rounded border border-[#E0D9CC]">
                    <div className="text-[10px] uppercase tracking-wider text-[#9E7A4A] font-semibold mb-1.5">
                      Haute Florals & Scent Architecture
                    </div>
                    <p className="text-stone-700 leading-relaxed font-light">
                      {result.floralAndSensory}
                    </p>
                  </div>
                </div>

                {/* Gastronomic Direction */}
                <div className="bg-[#F4F1EA] p-4 rounded border border-[#E0D9CC] text-xs">
                  <div className="text-[10px] uppercase tracking-wider text-[#9E7A4A] font-semibold mb-1.5">
                    Gastronomic Philosophy & Sommelier Pairing
                  </div>
                  <p className="text-stone-700 leading-relaxed font-light">
                    {result.gastronomicDirection}
                  </p>
                </div>

                {/* 3-Day Itinerary Preview */}
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-[#1C1917] font-semibold mb-3">
                    Curated Multi-Day Journey Flow
                  </h4>
                  <div className="space-y-2.5">
                    {result.suggestedThreeDayFlow.map((flow, i) => (
                      <div key={i} className="p-3.5 bg-white rounded border border-[#E8E4D9] text-xs">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-semibold text-[#9E7A4A] mb-1">
                          <span>{flow.day}</span>
                          <span className="text-[#1C1917]">{flow.title}</span>
                        </div>
                        <p className="text-stone-600 font-light leading-relaxed">
                          {flow.experience}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Curator Note */}
                <div className="p-4 bg-[#1C1917] text-[#FAF9F5] rounded text-xs font-serif italic leading-relaxed">
                  "{result.curatorNote}"
                </div>

                {/* Transfer to Inquiry Button */}
                <div className="pt-2">
                  <button
                    id="transfer-concept-to-inquiry-btn"
                    onClick={() =>
                      onApplyToInquiry({
                        eventType,
                        destination,
                        guestCount,
                        visionNotes: `Concept: ${result.conceptTitle}\n\nAtmosphere: ${result.atmosphereSynopsis}\n\nVision Notes: ${visionNotes}`
                      })
                    }
                    className="w-full py-3.5 bg-[#9E7A4A] hover:bg-[#85653C] text-white text-xs uppercase tracking-[0.22em] font-medium rounded transition-all duration-300 flex items-center justify-center cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5 mr-2" />
                    Attach Concept to Official Inquiry Form
                  </button>
                </div>
              </div>
            ) : (
              /* Empty state / Initial preview banner */
              <div className="bg-[#FAF9F5] p-8 sm:p-12 rounded-lg border border-[#E0D9CC] text-center flex flex-col items-center justify-center min-h-[460px]">
                <div className="w-16 h-16 rounded-full bg-[#F4F1EA] border border-[#E0D9CC] flex items-center justify-center mb-5 text-[#9E7A4A]">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl text-[#1C1917] font-normal mb-3">
                  Awaiting Your Vision
                </h3>
                <p className="text-stone-500 text-sm font-light max-w-md mb-8 leading-relaxed">
                  Select your desired destination and aesthetic preferences on the left, then click <strong className="font-medium text-stone-700">"Generate Atelier Concept"</strong> to craft your bespoke high-society celebration dossier.
                </p>
                <button
                  onClick={() => handleGenerateConcept()}
                  className="px-6 py-3 bg-[#1C1917] hover:bg-[#9E7A4A] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] font-medium rounded transition-colors cursor-pointer"
                >
                  Generate Lake Como Sample Concept
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
