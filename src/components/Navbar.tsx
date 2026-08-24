import { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Shield, PhoneCall } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

export function Navbar({ activeSection, onNavigate, onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'services', label: 'The Atelier' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'vision-architect', label: 'AI Vision Studio' },
    { id: 'press', label: 'Press & Acclaim' },
    { id: 'about', label: 'Philosophy' },
    { id: 'contact', label: 'Atelier' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E8E4D9] shadow-[0_4px_24px_rgba(0,0,0,0.03)] py-3'
          : 'bg-gradient-to-b from-[#1C1917]/70 via-[#1C1917]/30 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Monogram & Title */}
        <button
          id="brand-logo-btn"
          onClick={() => onNavigate('hero')}
          className="text-left group cursor-pointer"
        >
          <span
            className={`font-display text-xl sm:text-2xl font-medium tracking-[0.25em] block transition-colors duration-300 ${
              scro mylled ? 'text-[#1C1917] group-hover:text-[#9E7A4A]' : 'text-white group-hover:text-[#E8D5B5]'
            }`}
          >
            SPLURGE EVENTS
          </span>
          <span
            className={`text-[9px] uppercase tracking-[0.35em] block font-light transition-colors duration-300 ${
              scrolled ? 'text-[#78716C]' : 'text-stone-300'
            }`}
          >
            Weddings & Celebrations • London
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => onNavigate(link.id)}
                className={`text-[12px] uppercase tracking-[0.2em] font-medium transition-all duration-300 relative py-1 cursor-pointer ${
                  scrolled
                    ? isActive
                      ? 'text-[#9E7A4A] font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                    : isActive
                    ? 'text-[#F4EAD4] font-semibold'
                    : 'text-stone-200 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#9E7A4A] transition-all" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center space-x-3">
          <button
            id="nav-discretion-badge"
            onClick={() => onNavigate('services')}
            className={`hidden xl:inline-flex items-center text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full border transition-all ${
              scrolled
                ? 'border-[#E0D9CC] text-[#78716C] bg-[#F4F1EA]/60 hover:border-[#9E7A4A]'
                : 'border-white/20 text-stone-300 bg-black/20 hover:border-white/40'
            }`}
          >
            <Shield className="w-3 h-3 mr-1.5 text-[#9E7A4A]" />
            Strict NDA & Discretion
          </button>

          <button
            id="nav-inquire-cta-btn"
            onClick={onOpenInquiry}
            className={`text-[11px] uppercase tracking-[0.22em] px-5 py-2.5 rounded transition-all duration-300 font-medium cursor-pointer shadow-sm ${
              scrolled
                ? 'bg-[#1C1917] text-[#FAF9F5] hover:bg-[#9E7A4A] hover:shadow-md'
                : 'bg-[#FAF9F5] text-[#1C1917] hover:bg-[#F2ECE1] hover:shadow-md'
            }`}
          >
            Bespoke Inquiry
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center space-x-2">
          <button
            id="mobile-inquire-quick-btn"
            onClick={onOpenInquiry}
            className={`text-[10px] uppercase tracking-widest px-3 py-1.5 rounded font-medium ${
              scrolled ? 'bg-[#1C1917] text-white' : 'bg-white text-[#1C1917]'
            }`}
          >
            Inquire
          </button>
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-md transition-colors ${
              scrolled ? 'text-[#1C1917] hover:bg-[#EAE6DC]' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#FAF9F5] border-b border-[#E8E4D9] text-[#1C1917] px-6 py-6 space-y-4 shadow-xl animate-fadeIn"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-${link.id}`}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className="text-left text-sm uppercase tracking-[0.2em] font-medium text-[#44403C] hover:text-[#9E7A4A] py-2 border-b border-stone-200/50"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col space-y-3">
            <button
              id="mobile-drawer-inquiry-btn"
              onClick={() => {
                onOpenInquiry();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-[#1C1917] text-[#FAF9F5] text-center text-xs uppercase tracking-[0.22em] py-3 rounded font-medium hover:bg-[#9E7A4A] transition-colors"
            >
              Request Consultation
            </button>
            <div className="flex items-center justify-center text-[10px] uppercase tracking-widest text-[#78716C] pt-1">
              <PhoneCall className="w-3 h-3 mr-1.5 text-[#9E7A4A]" />
              Mayfair Atelier: +44 (0)20 7493 8812
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
