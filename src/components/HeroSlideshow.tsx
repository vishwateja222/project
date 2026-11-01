import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, MapPin, Sparkles, ArrowDown } from 'lucide-react';
import { HERO_SLIDES } from '../data/galleryData';

interface HeroSlideshowProps {
  onExploreHeritage: () => void;
  onDiscoverCulture: () => void;
  onSelectStateById: (stateId: string) => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  onExploreHeritage,
  onDiscoverCulture,
  onSelectStateById,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentSlide = HERO_SLIDES[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full h-[92vh] min-h-[620px] max-h-[960px] overflow-hidden bg-stone-950 text-white select-none">
      {/* Background Rotating Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with slight scale animation */}
            <img
              src={slide.image}
              alt={slide.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center transform transition-transform duration-7000 ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />

            {/* Dark Transparent Gradient Overlay for Maximum Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-stone-950/40" />
            <div className="absolute inset-0 bg-radial from-transparent via-stone-950/40 to-stone-950/80" />
          </div>
        );
      })}

      {/* Hero Content Container */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between pt-16 pb-12">
        {/* Top Tagline pill-free quiet kicker */}
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-widest uppercase text-amber-300">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Every State Has a Story · Every Tradition Has a History</span>
        </div>

        {/* Central Monumental Typography */}
        <div className="max-w-3xl my-auto space-y-5">
          <h1 className="font-cinzel text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-orange-200 drop-shadow-sm leading-none">
            BHARAT DARSHAN
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-amber-200/90 leading-snug">
            "Discover the Soul of India – Where Every State Tells a Story."
          </p>

          <p className="text-sm sm:text-base md:text-lg text-stone-300 font-sans max-w-2xl leading-relaxed">
            Embark on an immersive cultural odyssey across all 28 states and 8 union territories. 
            Traverse millennium-old temples, royal desert citadels, sacred classical dances, and authentic regional cuisines.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreHeritage}
              className="px-6 sm:px-8 py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white text-sm sm:text-base font-semibold rounded-lg shadow-lg shadow-amber-900/30 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              Explore India's Heritage
            </button>

            <button
              onClick={onDiscoverCulture}
              className="px-6 sm:px-8 py-3.5 bg-stone-900/80 hover:bg-stone-800 text-amber-200 hover:text-white text-sm sm:text-base font-medium rounded-lg border border-amber-600/40 backdrop-blur-sm transition-all cursor-pointer"
            >
              Discover Indian Culture
            </button>
          </div>
        </div>

        {/* Bottom Slide Info Ribbon and Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
          {/* Current Monument Card Badge */}
          <button
            onClick={() => onSelectStateById(currentSlide.stateId)}
            className="flex items-center gap-3 text-left group bg-stone-900/60 hover:bg-stone-900/90 border border-stone-700/60 rounded-lg px-4 py-2.5 backdrop-blur-sm transition-colors cursor-pointer"
          >
            <div className="p-2 rounded bg-amber-600/20 text-amber-400 group-hover:scale-110 transition-transform">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-amber-300 font-medium">
                Featured Monument
              </div>
              <div className="text-sm font-serif font-bold text-white group-hover:text-amber-200 transition-colors">
                {currentSlide.title} · <span className="font-sans font-normal text-xs text-stone-300">{currentSlide.location}</span>
              </div>
            </div>
          </button>

          {/* Slide Indicator Dots & Playback Controls */}
          <div className="flex items-center gap-4 self-end sm:self-auto">
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === currentIndex
                      ? 'w-8 bg-amber-400'
                      : 'w-2 bg-stone-600 hover:bg-stone-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-md bg-stone-900/60 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700/60 transition-colors cursor-pointer"
                aria-label="Previous Monument"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-md bg-stone-900/60 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700/60 transition-colors cursor-pointer"
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                onClick={handleNext}
                className="p-2 rounded-md bg-stone-900/60 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700/60 transition-colors cursor-pointer"
                aria-label="Next Monument"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bounce arrow down to interactive map */}
      <button 
        onClick={onExploreHeritage}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 p-2 text-stone-400 hover:text-amber-400 transition-colors animate-bounce cursor-pointer hidden md:block"
        aria-label="Scroll to Interactive Map"
      >
        <ArrowDown className="w-5 h-5" />
      </button>
    </section>
  );
};
