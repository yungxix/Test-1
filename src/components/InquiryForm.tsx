import { useState, useEffect, type FormEvent } from 'react';
import { Sparkles, Shield, Send, CheckCircle2, Lock, Download, Calendar, User, Phone, Mail, Building, MapPin, DollarSign, Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { InquiryFormData } from '../types';

interface InquiryFormProps {
  initialData?: Partial<InquiryFormData>;
  onClearPreFill?: () => void;
}

export function InquiryForm({ initialData, onClearPreFill }: InquiryFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<InquiryFormData>({
    clientType: 'couple',
    fullName: '',
    email: '',
    phone: '',
    countryCode: '+44 (UK)',
    companyOrFamilyOffice: '',
    eventType: 'multi_day_wedding',
    targetDate: '',
    dateFlexibility: 'flexible_month',
    estimatedGuestCount: '150-300 Guests',
    targetDestination: 'Lake Como / Italian Lakes',
    estimatedBudget: '£500,000 – £1,000,000',
    requireNDA: true,
    visionNotes: '',
    servicesNeeded: [
      'Full-Scale Spatial Architecture & Marquees',
      'Haute Creative Direction & Florals',
      'Multi-Day Guest Hospitality & Logistics',
      'Michelin Gastronomy & Curated Entertainment'
    ],
    referralSource: 'Vogue / Editorial Press'
  });

  // Apply pre-filled data when received from Portfolio or AI Studio
  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData
      }));
    }
  }, [initialData]);

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => {
      const exists = prev.servicesNeeded.includes(service);
      return {
        ...prev,
        servicesNeeded: exists
          ? prev.servicesNeeded.filter((s) => s !== service)
          : [...prev.servicesNeeded, service]
      };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await res.json();
      setSubmissionResult(result);
      setSubmitted(true);

      // Trigger celebratory confetti with luxury gold & champagne colors
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C5A880', '#D4AF37', '#FAF9F5', '#8C7A6B']
        });
      } catch (err) {
        // Safe fallback
      }
    } catch (error) {
      console.error('Inquiry submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadDossier = () => {
    const summaryText = `=====================================================
SARAH HAYWOOD WEDDINGS & CELEBRATIONS LONDON
MAYFAIR ATELIER — CONFIDENTIAL CLIENT INQUIRY DOSSIER
=====================================================
Reference ID: ${submissionResult?.referenceId || 'SH-MAYFAIR-CONFIDENTIAL'}
Date Received: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
Discretion Status: ${formData.requireNDA ? 'MANDATORY NON-DISCLOSURE AGREEMENT (NDA) ATTACHED' : 'LONDON ATELIER STANDARD DISCRETION PROTOCOL'}

CLIENT & REPRESENTATION:
- Client Category: ${formData.clientType.toUpperCase()}
- Full Name: ${formData.fullName}
- Primary Email: ${formData.email}
- Contact Phone: ${formData.countryCode} ${formData.phone}
${formData.companyOrFamilyOffice ? `- Family Office / Entity: ${formData.companyOrFamilyOffice}` : ''}

CELEBRATION DETAILS:
- Event Nature: ${formData.eventType.replace('_', ' ').toUpperCase()}
- Target Destination: ${formData.targetDestination}
- Projected Guests: ${formData.estimatedGuestCount}
- Target Date / Timeline: ${formData.targetDate || 'To be determined'} (${formData.dateFlexibility})
- Estimated Production Investment: ${formData.estimatedBudget}

SERVICES COMMISSIONED:
${formData.servicesNeeded.map((s) => `  * ${s}`).join('\n')}

BESPOKE VISION & NOTES:
${formData.visionNotes || 'To be expanded during confidential Mayfair consultation.'}

=====================================================
London Atelier: Brook Street, Mayfair, London W1K
Telephone: +44 (0)20 7493 8812
=====================================================`;

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Sarah_Haywood_Inquiry_${submissionResult?.referenceId || 'Dossier'}.txt`;
    link.click();
  };

  return (
    <section id="inquiry" className="py-24 sm:py-32 bg-[#FAF9F5] text-[#1C1917] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#9E7A4A] font-semibold mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>Confidential Atelier Portal</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-[#1C1917] tracking-tight mb-5 leading-tight">
            Commission an <br />
            <span className="italic font-normal">Extraordinary Celebration</span>
          </h2>

          <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            We accept a strictly limited number of commissions each year to ensure uncompromising focus, architectural originality, and bespoke hospitality.
          </p>
        </div>

        {/* Form or Confirmation Display */}
        {!submitted ? (
          <div className="bg-[#FAF9F5] rounded-xl border border-[#E0D9CC] shadow-xl overflow-hidden">
            {/* Step Progress Header */}
            <div className="bg-[#F4F1EA] border-b border-[#E0D9CC] px-6 sm:px-10 py-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#9E7A4A]">
                    Step {currentStep} of 4
                  </span>
                  <span className="text-stone-400">•</span>
                  <span className="text-xs uppercase tracking-widest font-medium text-[#1C1917]">
                    {currentStep === 1 && 'Celebration Profile'}
                    {currentStep === 2 && 'Destination & Setting'}
                    {currentStep === 3 && 'Production Scope & Budget'}
                    {currentStep === 4 && 'Representation & Discretion'}
                  </span>
                </div>

                {/* Progress Pills */}
                <div className="flex space-x-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        step === currentStep
                          ? 'w-8 bg-[#9E7A4A]'
                          : step < currentStep
                          ? 'w-4 bg-[#1C1917]'
                          : 'w-4 bg-[#DCD6C8]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Form Steps */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-10">
              {/* STEP 1: Celebration Profile */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="font-serif text-2xl text-[#1C1917] font-medium mb-1">
                      The Celebration Nature
                    </h3>
                    <p className="text-xs text-stone-500 font-light">
                      Please tell us regarding the nature and magnitude of the intended celebration.
                    </p>
                  </div>

                  {/* Representation Selector */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-2">
                      Inquiring on Behalf of
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                      {[
                        { id: 'couple', label: 'The Couple / Hosts' },
                        { id: 'family_office', label: 'Family Office' },
                        { id: 'pa_representative', label: 'Personal / Executive Assistant' },
                        { id: 'corporate_host', label: 'Private Entity' }
                      ].map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setFormData({ ...formData, clientType: item.id as any })}
                          className={`p-3 rounded border text-left transition-all cursor-pointer ${
                            formData.clientType === item.id
                              ? 'bg-[#1C1917] border-[#1C1917] text-white font-medium'
                              : 'bg-white border-[#DCD6C8] text-[#57534E] hover:border-[#9E7A4A]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Event Type Grid */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-2">
                      Celebration Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                      {[
                        { id: 'multi_day_wedding', label: 'Multi-Day Destination Wedding' },
                        { id: 'wedding', label: 'Private Estate Stately Wedding' },
                        { id: 'milestone_gala', label: 'Milestone Birthday / Gala Ball' },
                        { id: 'private_estate_party', label: 'Private Residence Commission' },
                        { id: 'destination_celebration', label: 'Sovereign / Royal Gathering' }
                      ].map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setFormData({ ...formData, eventType: item.id as any })}
                          className={`p-3.5 rounded border text-left transition-all cursor-pointer ${
                            formData.eventType === item.id
                              ? 'bg-[#1C1917] border-[#1C1917] text-white font-medium shadow-xs'
                              : 'bg-white border-[#DCD6C8] text-[#57534E] hover:border-[#9E7A4A]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Guests & Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                        Projected Guest Count
                      </label>
                      <select
                        id="inquiry-guest-count"
                        value={formData.estimatedGuestCount}
                        onChange={(e) => setFormData({ ...formData, estimatedGuestCount: e.target.value })}
                        className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-xs text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                      >
                        <option value="Intimate (< 50 Guests)">Intimate (&lt; 50 Guests)</option>
                        <option value="50-150 VIP Guests">50 – 150 VIP Guests</option>
                        <option value="150-300 Guests">150 – 300 Guests</option>
                        <option value="300-500 Grand Scale">300 – 500 Grand Scale</option>
                        <option value="500+ Landmark Event">500+ Landmark Event</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                        Date Flexibility
                      </label>
                      <select
                        id="inquiry-flexibility"
                        value={formData.dateFlexibility}
                        onChange={(e) => setFormData({ ...formData, dateFlexibility: e.target.value as any })}
                        className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-xs text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                      >
                        <option value="flexible_month">Flexible across a specific month</option>
                        <option value="flexible_season">Flexible across a chosen season</option>
                        <option value="exact">Exact fixed date required</option>
                      </select>
                    </div>
                  </div>

                  {/* Target Date */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                      Target Date / Year Window
                    </label>
                    <input
                      id="inquiry-date-input"
                      type="text"
                      value={formData.targetDate}
                      onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                      placeholder="e.g. June 2025 or Autumn 2026"
                      className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-xs text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Destination & Setting */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="font-serif text-2xl text-[#1C1917] font-medium mb-1">
                      The Setting & Destinations
                    </h3>
                    <p className="text-xs text-stone-500 font-light">
                      Where in the world do you envision gathering your guests?
                    </p>
                  </div>

                  {/* Destination Options */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-2">
                      Primary Destination or Venue Architecture
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {[
                        { title: 'Lake Como & Northern Italian Lakes', desc: 'Historic villas, wooden Riva transfers, and alpine reflections.' },
                        { title: 'London Heritage Landmark / Palace', desc: 'Sir Christopher Wren halls, Royal Parks, and Mayfair venues.' },
                        { title: 'Cotswolds & English Stately Estates', desc: '800-acre private estates, glasshouse marquees, and deer parks.' },
                        { title: 'French Riviera & Cap d’Antibes', desc: 'Seaside glamour, cliffside villas, and private yacht anchorages.' },
                        { title: 'Venetian Grand Canal Palazzos', desc: 'Renaissance palaces, private water taxis, and masked balls.' },
                        { title: 'St. Moritz & Swiss Alpine Valleys', desc: 'Heated glass pavilions, snowcat arrivals, and winter galas.' },
                        { title: 'Scottish Highlands Historic Castle', desc: 'Highland castles, torchlit drives, and single malt banquets.' },
                        { title: 'Private Island / Remote Worldwide', desc: 'Total sovereign isolation with private air charters and logistics.' }
                      ].map((dest, idx) => (
                        <div
                          key={idx}
                          onClick={() => setFormData({ ...formData, targetDestination: dest.title })}
                          className={`p-4 rounded border text-left transition-all cursor-pointer ${
                            formData.targetDestination === dest.title
                              ? 'bg-[#F4F1EA] border-[#9E7A4A] ring-1 ring-[#9E7A4A]'
                              : 'bg-white border-[#DCD6C8] hover:border-stone-400'
                          }`}
                        >
                          <div className="font-medium text-xs text-[#1C1917] mb-0.5">{dest.title}</div>
                          <div className="text-[11px] text-stone-500 font-light leading-snug">{dest.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Services Checklist */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-2">
                      Required Atelier Disciplines
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {[
                        'Full-Scale Spatial Architecture & Marquees',
                        'Haute Creative Direction & Florals',
                        'Multi-Day Guest Hospitality & Logistics',
                        'Michelin Gastronomy & Curated Entertainment',
                        'Private Aviation & Charter Coordination',
                        'Strict Family Office & Sovereign Protocol'
                      ].map((srv, i) => {
                        const isChecked = formData.servicesNeeded.includes(srv);
                        return (
                          <div
                            key={i}
                            onClick={() => handleServiceToggle(srv)}
                            className={`p-3 rounded border flex items-center justify-between transition-all cursor-pointer ${
                              isChecked
                                ? 'bg-[#1C1917] text-white border-[#1C1917]'
                                : 'bg-white text-stone-700 border-[#DCD6C8]'
                            }`}
                          >
                            <span>{srv}</span>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                                isChecked ? 'bg-[#9E7A4A] border-[#9E7A4A] text-white' : 'border-stone-300'
                              }`}
                            >
                              {isChecked && '✓'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Production Scope & Budget */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="font-serif text-2xl text-[#1C1917] font-medium mb-1">
                      Production Scope & Investment
                    </h3>
                    <p className="text-xs text-stone-500 font-light">
                      To design with authenticity and realistic architectural ambition, we discuss investment parameters transparently.
                    </p>
                  </div>

                  {/* Investment Tier Selection */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-2">
                      Estimated Production Investment Range (GBP / EUR / USD)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {[
                        { tier: '£250,000 – £500,000', label: 'Bespoke Private Gathering', note: 'Intimate single or two-day celebrations in established luxury venues.' },
                        { tier: '£500,000 – £1,000,000', label: 'Grand Multi-Day Production', note: 'Destination celebrations, bespoke marquee builds, and guest hospitality.' },
                        { tier: '£1,000,000 – £3,000,000', label: 'Landmark International Gala', note: 'Private estate glasshouse engineering, 5-star hotel takeovers, and headline acts.' },
                        { tier: '£3,000,000+', label: 'Imperial / Sovereign Scale', note: 'Monumental temporary architecture, private island takeovers, and global talent.' }
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => setFormData({ ...formData, estimatedBudget: item.tier })}
                          className={`p-4 rounded border text-left transition-all cursor-pointer ${
                            formData.estimatedBudget === item.tier
                              ? 'bg-[#F4F1EA] border-[#9E7A4A] ring-1 ring-[#9E7A4A]'
                              : 'bg-white border-[#DCD6C8] hover:border-stone-400'
                          }`}
                        >
                          <div className="font-serif text-base font-semibold text-[#1C1917]">{item.tier}</div>
                          <div className="text-[11px] font-medium text-[#9E7A4A] uppercase tracking-wider mt-0.5">{item.label}</div>
                          <div className="text-[10px] text-stone-500 mt-1 font-light leading-snug">{item.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* NDA Request */}
                  <div className="p-4 bg-[#F4F1EA] rounded-md border border-[#E0D9CC] flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-[#9E7A4A] flex-shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-[#1C1917]">
                          Mandatory Non-Disclosure Agreement (NDA)
                        </div>
                        <div className="text-[11px] text-stone-500 font-light">
                          Require our legal atelier to countersign an NDA prior to initial consultation call.
                        </div>
                      </div>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.requireNDA}
                        onChange={(e) => setFormData({ ...formData, requireNDA: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9E7A4A]" />
                    </label>
                  </div>

                  {/* Vision Notes */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                      Bespoke Vision & Special Considerations
                    </label>
                    <textarea
                      rows={4}
                      value={formData.visionNotes}
                      onChange={(e) => setFormData({ ...formData, visionNotes: e.target.value })}
                      placeholder="Please outline any specific aesthetic dreams, musical requests, structural requirements, or confidentiality parameters..."
                      className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-xs text-[#1C1917] focus:outline-none focus:border-[#9E7A4A] resize-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: Representation & Discretion */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <h3 className="font-serif text-2xl text-[#1C1917] font-medium mb-1">
                      Direct Representation & Contact
                    </h3>
                    <p className="text-xs text-stone-500 font-light">
                      All communications are handled with sovereign discretion by Sarah Haywood and Senior Partners.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    {/* Full Name */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                        Full Name / Principal Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Lord Marcus Sterling / Sofia Rossi"
                        className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                        Confidential Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="principal@familyoffice.com"
                        className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                        Telephone Number *
                      </label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={formData.countryCode}
                          onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                          className="w-28 p-3.5 bg-white border border-[#DCD6C8] rounded text-center text-[#1C1917] focus:outline-none"
                        />
                        <input
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="20 7493 8812"
                          className="flex-1 p-3.5 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                        />
                      </div>
                    </div>

                    {/* Family Office or Org */}
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                        Family Office / Company (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.companyOrFamilyOffice}
                        onChange={(e) => setFormData({ ...formData, companyOrFamilyOffice: e.target.value })}
                        placeholder="e.g. Geneva Private Capital / Family Office"
                        className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                      />
                    </div>
                  </div>

                  {/* Referral Source */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#57534E] mb-1.5">
                      How Did You Learn of Sarah Haywood Atelier?
                    </label>
                    <select
                      value={formData.referralSource}
                      onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
                      className="w-full p-3.5 bg-white border border-[#DCD6C8] rounded text-xs text-[#1C1917] focus:outline-none focus:border-[#9E7A4A]"
                    >
                      <option value="Vogue / Harper's Bazaar / Editorial Press">Vogue / Harper's Bazaar / Editorial Press</option>
                      <option value="Private Recommendation from Past Client">Private Recommendation from Past Client</option>
                      <option value="Family Office / Wealth Management Advisor">Family Office / Wealth Management Advisor</option>
                      <option value="Luxury Hotel / Palace Concierge Referral">Luxury Hotel / Palace Concierge Referral</option>
                      <option value="Direct Reputation">Direct International Reputation</option>
                    </select>
                  </div>

                  {/* Discretion Summary Badge */}
                  <div className="p-4 bg-[#1C1917] text-[#FAF9F5] rounded text-xs font-light leading-relaxed flex items-start space-x-3">
                    <Lock className="w-4 h-4 text-[#C5A880] mt-0.5 flex-shrink-0" />
                    <span>
                      <strong className="font-medium text-[#E8D5B5]">Confidentiality Guarantee:</strong> Your information is encrypted and transmitted directly to the private desk of Sarah Haywood. No information is ever shared with outside parties without express written permission.
                    </span>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="mt-8 pt-6 border-t border-[#E8E4D9] flex items-center justify-between">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((prev) => prev - 1)}
                    className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer py-2"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous Step
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((prev) => prev + 1)}
                    className="inline-flex items-center px-6 py-3 bg-[#1C1917] hover:bg-[#9E7A4A] text-white text-xs uppercase tracking-[0.2em] font-medium rounded transition-all duration-300 cursor-pointer shadow-sm"
                  >
                    Continue to Step {currentStep + 1}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading || !formData.fullName || !formData.email}
                    className="inline-flex items-center px-8 py-3.5 bg-[#9E7A4A] hover:bg-[#85653C] text-white text-xs uppercase tracking-[0.22em] font-medium rounded transition-all duration-300 cursor-pointer shadow-md disabled:opacity-50"
                  >
                    {loading ? (
                      <>Transmitting Confidential Dossier...</>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2.5" />
                        Transmit Private Dossier
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          /* VIP Dossier Confirmation Screen */
          <div
            id="inquiry-success-card"
            className="bg-[#FAF9F5] rounded-xl border border-[#C5A880] shadow-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto animate-fadeIn"
          >
            <div className="w-16 h-16 rounded-full bg-[#F4F1EA] border border-[#C5A880] text-[#9E7A4A] flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[#9E7A4A] bg-[#F4F1EA] px-4 py-1.5 rounded-full">
              Dossier Transmitted Successfully
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-normal mt-4 mb-2">
              Thank You, {formData.fullName}
            </h3>

            <p className="font-serif italic text-base text-stone-600 mb-6">
              Your confidential inquiry has been registered with the Sarah Haywood Mayfair Atelier.
            </p>

            {/* Reference Badge */}
            <div className="bg-[#F4F1EA] p-5 rounded-lg border border-[#E0D9CC] text-left space-y-3 mb-8 text-xs">
              <div className="flex items-center justify-between border-b border-[#DCD6C8] pb-2">
                <span className="text-[10px] uppercase tracking-wider text-[#78716C]">VIP Reference ID</span>
                <span className="font-mono font-bold text-[#1C1917] text-sm">
                  {submissionResult?.referenceId || 'SH-2025-LON-9012'}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-[#DCD6C8] pb-2">
                <span className="text-[10px] uppercase tracking-wider text-[#78716C]">Lead Partner</span>
                <span className="font-medium text-[#1C1917]">Sarah Haywood & Client Director</span>
              </div>

              <div className="flex items-center justify-between border-b border-[#DCD6C8] pb-2">
                <span className="text-[10px] uppercase tracking-wider text-[#78716C]">Confidential Protocol</span>
                <span className="font-medium text-[#9E7A4A]">
                  {formData.requireNDA ? 'Strict NDA Transmitted' : 'London Atelier Protocol'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-[#78716C]">Response Target</span>
                <span className="font-medium text-[#1C1917]">Within 24 Business Hours</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={downloadDossier}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-[#1C1917] hover:bg-[#9E7A4A] text-white text-xs uppercase tracking-[0.2em] font-medium rounded transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 mr-2 text-[#E8D5B5]" />
                Download Formal Dossier
              </button>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setCurrentStep(1);
                  if (onClearPreFill) onClearPreFill();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-white border border-[#DCD6C8] hover:border-stone-400 text-[#1C1917] text-xs uppercase tracking-[0.2em] font-medium rounded transition-colors cursor-pointer"
              >
                Submit Additional Brief
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
