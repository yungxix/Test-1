import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, MapPin, Compass, Play, Pause, Volume2, VolumeX, Film } from 'lucide-react';

interface HeroSectionProps {
  onExplorePortfolio: () => void;
  onOpenInquiry: () => void;
  onOpenVisionStudio: () => void;
}

interface HeroScene {
  id: string;
  title: string;
  location: string;
  videoUrl: string;
  posterUrl: string;
  badge: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'first-dance',
    title: 'The Starlight Ballroom Waltz',
    location: 'Blenheim Palace, Oxfordshire',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-having-their-first-dance-at-the-wedding-41804-large.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop',
    badge: 'Royal Ballroom Production'
  },
  {
    id: 'banquet-toast',
    title: 'Haute Banqueting & Champagne Toast',
    location: 'Villa Balbiano, Lake Como',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-champagne-glasses-toast-at-a-celebration-42998-large.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2000&auto=format&fit=crop',
    badge: 'Michelin Gastronomy'
  },
  {
    id: 'estate-aerial',
    title: 'The Glasshouse & Botanical Gardens',
    location: 'Private Cotswolds 800-Acre Estate',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-french-chateau-and-its-gardens-43750-large.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?q=80&w=2000&auto=format&fit=crop',
    badge: 'Architectural Glasshouse'
  },
  {
    id: 'night-gala',
    title: 'Grand Bal Starlight & Sparkler Procession',
    location: 'Château de Vaux-le-Vicomte, France',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-wedding-guests-celebrating-with-sparklers-at-night-42289-large.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=2000&auto=format&fit=crop',
    badge: 'Midnight Nocturne'
  }
];

export function HeroSection({ onExplorePortfolio, onOpenInquiry, onOpenVisionStudio }: HeroSectionProps) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeScene = HERO_SCENES[currentSceneIndex];

  // Auto-advance scenes periodically if desired or smooth transitions
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = isMuted;
      video.playsInline = true;
      if (isPlaying) {
        video.play().catch(() => {
          // Autoplay fallback with mute
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => {});
        });
      } else {
        video.pause();
      }
    }
  }, [currentSceneIndex, isPlaying, isMuted]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSceneChange = (index: number) => {
    setIsVideoLoaded(false);
    setCurrentSceneIndex(index);
  };

  return (
    <section id="hero" className="relative min-h-[95vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#121110]">
      {/* Animated Video Background Element */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Background Poster Image as immediate load layer */}
        <img
          src={activeScene.posterUrl}
          alt={activeScene.title}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
          referrerPolicy="no-referrer"
        />

        {/* The Animated Video Layer */}
        <video
          ref={videoRef}
          key={activeScene.videoUrl}
          src={activeScene.videoUrl}
          poster={activeScene.posterUrl}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-1000"
        />

        {/* Luxury Multi-Layer Vignette & Color Grading Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/55 to-[#141210]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/70 via-transparent to-[#141210]/70" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#141210]/20 to-[#141210]/80" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-20 text-white">
        {/* Editorial Subheader with Live Video Badge */}
        <div className="inline-flex items-center space-x-2 bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C5A880]/40 text-[#E8D5B5] mb-6 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-ping" />
          <span className="text-[10px] uppercase tracking-[0.28em] font-medium">
            Cinematic Mayfair Atelier • London & Worldwide
          </span>
        </div>

        {/* Signature Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-light leading-[1.06] tracking-tight text-[#FAF9F5] mb-6 drop-shadow-md">
          Architects of the World’s <br className="hidden sm:inline" />
          <span className="italic font-normal text-[#E8D5B5] font-serif">Most Extraordinary</span> Celebrations
        </h1>

        {/* Narrative Description */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-stone-200 font-light leading-relaxed mb-10 tracking-wide">
          Bespoke high-society wedding design, private estate temporary architecture, and multi-day international productions crafted with effortless British refinement and absolute discretion.
        </p>

        {/* Action Button Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-12">
          <button
            id="hero-explore-portfolio-btn"
            onClick={onExplorePortfolio}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#FAF9F5] text-[#1C1917] text-xs uppercase tracking-[0.22em] font-semibold rounded hover:bg-[#E8D5B5] transition-all duration-300 shadow-xl cursor-pointer group"
          >
            Explore Selected Portfolio
            <ArrowRight className="w-4 h-4 ml-2.5 group-hover:translate-x-1 transition-transform text-[#9E7A4A]" />
          </button>

          <button
            id="hero-request-consultation-btn"
            onClick={onOpenInquiry}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-black/50 hover:bg-black/80 backdrop-blur-md text-[#FAF9F5] border border-stone-400/40 hover:border-[#C5A880] text-xs uppercase tracking-[0.22em] font-medium rounded transition-all duration-300 cursor-pointer shadow-lg"
          >
            Request Private Consultation
          </button>

          <button
            id="hero-ai-vision-btn"
            onClick={onOpenVisionStudio}
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-4 bg-[#C5A880]/20 hover:bg-[#C5A880]/35 backdrop-blur-md text-[#F4EAD4] border border-[#C5A880]/50 text-xs uppercase tracking-[0.2em] font-medium rounded transition-all duration-300 cursor-pointer group"
          >
            <Compass className="w-3.5 h-3.5 mr-2 text-[#C5A880]" />
            AI Atmosphere Studio
          </button>
        </div>

        {/* Video Scene Selector Bar & Video Controls */}
        <div className="bg-black/60 backdrop-blur-lg border border-white/15 rounded-xl p-4 sm:p-5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Active Scene Information */}
          <div className="flex items-center space-x-3 text-left w-full md:w-auto">
            <div className="w-9 h-9 rounded-full bg-[#C5A880]/20 border border-[#C5A880]/40 flex items-center justify-center flex-shrink-0 text-[#E8D5B5]">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[9px] uppercase tracking-[0.22em] text-[#C5A880] font-semibold">
                  {activeScene.badge}
                </span>
                <span className="text-stone-500">•</span>
                <span className="text-[10px] text-stone-300 font-light flex items-center">
                  <MapPin className="w-3 h-3 mr-1 text-[#C5A880]" />
                  {activeScene.location}
                </span>
              </div>
              <div className="font-serif text-sm sm:text-base text-white font-medium">
                {activeScene.title}
              </div>
            </div>
          </div>

          {/* Scene Switcher Pills */}
          <div className="flex items-center flex-wrap justify-center gap-1.5 w-full md:w-auto">
            {HERO_SCENES.map((scene, idx) => {
              const isCurrent = idx === currentSceneIndex;
              return (
                <button
                  key={scene.id}
                  id={`hero-scene-pill-${scene.id}`}
                  onClick={() => handleSceneChange(idx)}
                  className={`px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-medium transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#C5A880] text-[#1C1917] font-semibold shadow-sm'
                      : 'bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white'
                  }`}
                >
                  {scene.badge.split(' ')[0]}
                </button>
              );
            })}
          </div>

          {/* Play / Pause and Audio Controls */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            <button
              id="hero-toggle-play-btn"
              onClick={togglePlay}
              title={isPlaying ? 'Pause animated video' : 'Play animated video'}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white border border-white/10 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              id="hero-toggle-audio-btn"
              onClick={toggleMute}
              title={isMuted ? 'Unmute video' : 'Mute video'}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white border border-white/10 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#E8D5B5]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Press Badges Marquee / Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-[#121110]/90 backdrop-blur-md border-t border-[#332E27] py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-y-2 gap-x-8 text-[11px] uppercase tracking-[0.25em] text-[#C4BEB2]">
            <span className="flex items-center text-[#E8D5B5] font-serif italic tracking-wider">
              Accolades & Acclaim:
            </span>
            <span className="hover:text-white transition-colors">Vogue Global Top Planner</span>
            <span className="text-stone-600 hidden sm:inline">•</span>
            <span className="hover:text-white transition-colors">Harper’s Bazaar Best In The World</span>
            <span className="text-stone-600 hidden sm:inline">•</span>
            <span className="hover:text-white transition-colors">Tatler Party Architect</span>
            <span className="text-stone-600 hidden sm:inline">•</span>
            <span className="hover:text-white transition-colors">Financial Times "How To Spend It"</span>
          </div>
        </div>
      </div>
    </section>
  );
}

