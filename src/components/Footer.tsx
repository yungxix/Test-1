import { useState, type FormEvent } from 'react';
import { Sparkles, Shield, Mail, Phone, MapPin, Send, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <footer id="contact" className="bg-[#121110] text-[#FAF9F5] pt-20 pb-12 border-t border-[#262422]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#262422]">
          {/* Col 1: Brand Monogram & London Atelier Profile */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <span className="font-display text-2xl font-medium tracking-[0.25em] text-[#FAF9F5] block">
                SARAH HAYWOOD
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] block font-light mt-0.5">
                Weddings & Celebrations • London
              </span>
            </div>

            <p className="text-stone-400 text-xs font-light leading-relaxed max-w-sm pt-2">
              World-renowned luxury wedding planners, party architects, and spatial designers. Operating from Mayfair, London across private estates, historic European palaces, and coastal coordinates worldwide.
            </p>

            <div className="pt-2 flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-stone-400">
              <Shield className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Strict Sovereign & Family Office Discretion</span>
            </div>
          </div>

          {/* Col 2: Global Atelier Coordinates */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#E8D5B5] mb-3">
              Mayfair Atelier & Hubs
            </h4>

            <div className="space-y-2 text-stone-300 font-light">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A880] mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="block text-white font-normal">London Atelier (Headquarters)</strong>
                  Brook Street, Mayfair, London W1K 4HP, United Kingdom
                </div>
              </div>

              <div className="pt-2">
                <strong className="block text-white font-normal mb-0.5">International Consultation Hubs</strong>
                <p className="text-stone-400">Paris • Milan • Geneva • St. Moritz • New York</p>
              </div>

              <div className="pt-2 space-y-1">
                <div className="flex items-center space-x-2 text-stone-300">
                  <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>+44 (0)20 7493 8812</span>
                </div>
                <div className="flex items-center space-x-2 text-stone-300">
                  <Mail className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>atelier@sarahhaywood.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-2 space-y-2 text-xs">
            <h4 className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#E8D5B5] mb-3">
              Atelier Directory
            </h4>
            <ul className="space-y-2 text-stone-400 font-light">
              {[
                { id: 'portfolio', label: 'Selected Portfolio' },
                { id: 'services', label: 'The Atelier Craft' },
                { id: 'destinations', label: 'Global Destinations' },
                { id: 'vision-architect', label: 'AI Atmosphere Studio' },
                { id: 'press', label: 'Press & Acclaim' },
                { id: 'about', label: 'Philosophy & Story' },
                { id: 'inquiry', label: 'Confidential Inquiry' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      if (link.id === 'inquiry') {
                        onOpenInquiry();
                      } else {
                        onNavigate(link.id);
                      }
                    }}
                    className="hover:text-[#E8D5B5] transition-colors cursor-pointer text-left uppercase tracking-wider text-[10px]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: The Mayfair Dispatch / Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#E8D5B5] mb-2">
              The Mayfair Dispatch
            </h4>
            <p className="text-stone-400 text-xs font-light leading-relaxed">
              Curated seasonal wisdom on ultra-luxury entertaining, historic estate permissions, and private wedding architecture.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter private email address..."
                  className="w-full bg-[#1C1917] border border-[#38332E] rounded px-3.5 py-2.5 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-[#C5A880]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-[#C5A880] hover:bg-[#B38E5D] text-[#1C1917] text-[10px] uppercase tracking-wider font-semibold rounded transition-colors cursor-pointer flex items-center justify-center"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[#C5A880] text-[11px] font-serif italic flex items-center">
                  <Check className="w-3 h-3 mr-1" />
                  Thank you. You are enrolled in the confidential dispatch.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Protocol */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 font-light gap-4">
          <p>© {new Date().getFullYear()} Sarah Haywood Weddings & Celebrations. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-[10px] uppercase tracking-widest text-stone-400">
            <span>Mayfair London</span>
            <span>•</span>
            <span>Non-Disclosure Protocol</span>
            <span>•</span>
            <span>Private Commissions Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
