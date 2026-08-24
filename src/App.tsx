import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { PortfolioModal } from './components/PortfolioModal';
import { ServicesAtelier } from './components/ServicesAtelier';
import { DestinationsSection } from './components/DestinationsSection';
import { AiVisionArchitect } from './components/AiVisionArchitect';
import { PressAndAccolades } from './components/PressAndAccolades';
import { AboutPhilosophy } from './components/AboutPhilosophy';
import { InquiryForm } from './components/InquiryForm';
import { Footer } from './components/Footer';
import { PortfolioItem, InquiryFormData } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState<PortfolioItem | null>(null);
  const [inquiryPreFill, setInquiryPreFill] = useState<Partial<InquiryFormData> | undefined>(undefined);

  // Scroll to section helper
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenInquiry = (preFillData?: Partial<InquiryFormData>) => {
    if (preFillData) {
      setInquiryPreFill(preFillData);
    }
    scrollToSection('inquiry');
  };

  const handleCommissionSimilar = (item: PortfolioItem) => {
    handleOpenInquiry({
      targetDestination: item.location,
      visionNotes: `Inspired by Portfolio Archive: "${item.title}" at ${item.venue} (${item.location}). Estimated guest count: ${item.guestCount}.`,
      servicesNeeded: [
        'Full-Scale Spatial Architecture & Marquees',
        'Haute Creative Direction & Florals',
        'Multi-Day Guest Hospitality & Logistics'
      ]
    });
  };

  const handleApplyAiConcept = (conceptData: {
    eventType: string;
    destination: string;
    guestCount: string;
    visionNotes: string;
  }) => {
    handleOpenInquiry({
      targetDestination: conceptData.destination,
      estimatedGuestCount: conceptData.guestCount,
      visionNotes: conceptData.visionNotes
    });
  };

  const handleSelectDestination = (destName: string) => {
    handleOpenInquiry({
      targetDestination: destName,
      visionNotes: `Inquiry specifically exploring celebration production in ${destName}.`
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1C1917] flex flex-col font-sans selection:bg-[#C5A880]/30 selection:text-[#1C1917]">
      {/* Navigation Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenInquiry={() => scrollToSection('inquiry')}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Cinematic Hero Section */}
        <HeroSection
          onExplorePortfolio={() => scrollToSection('portfolio')}
          onOpenInquiry={() => scrollToSection('inquiry')}
          onOpenVisionStudio={() => scrollToSection('vision-architect')}
        />

        {/* 2. Signature Portfolio Gallery */}
        <PortfolioGallery onSelectItem={(item) => setSelectedPortfolioItem(item)} />

        {/* 3. The Atelier Craft & Services */}
        <ServicesAtelier onOpenInquiry={() => scrollToSection('inquiry')} />

        {/* 4. Global Horizons & Destinations */}
        <DestinationsSection onSelectDestination={handleSelectDestination} />

        {/* 5. AI Bespoke Atmosphere & Palette Architect Studio */}
        <AiVisionArchitect onApplyToInquiry={handleApplyAiConcept} />

        {/* 6. Press Accolades, Testimonials & The Journal */}
        <PressAndAccolades />

        {/* 7. About Sarah Haywood & The Atelier Heritage */}
        <AboutPhilosophy onOpenInquiry={() => scrollToSection('inquiry')} />

        {/* 8. High-End Event Planning Inquiry Portal */}
        <InquiryForm
          initialData={inquiryPreFill}
          onClearPreFill={() => setInquiryPreFill(undefined)}
        />
      </main>

      {/* Fullscreen Case Study Modal */}
      <PortfolioModal
        item={selectedPortfolioItem}
        onClose={() => setSelectedPortfolioItem(null)}
        onCommissionSimilar={handleCommissionSimilar}
      />

      {/* Luxury Footer & Atelier Coordinates */}
      <Footer
        onNavigate={scrollToSection}
        onOpenInquiry={() => scrollToSection('inquiry')}
      />
    </div>
  );
}
