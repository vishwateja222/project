import React, { useState, useEffect, useMemo } from 'react';
import { StateData } from '../types/culture';
import { 
  getStateVisuals, 
  getStateTabGallery, 
  GalleryPhotoItem,
  resolveDishImage,
  resolvePlaceImage,
  resolveFestivalImage,
  resolveDanceImage,
  resolveDressingImage,
  resolveArtImage,
  RANI_KI_VAV_IMG,
  SUN_TEMPLE_MODHERA_IMG,
  RANN_OF_KUTCH_IMG,
  MENS_ATTIRE_GUJARAT_IMG,
  KONARK_IMG,
  JAGANNATH_IMG,
  MENS_ATTIRE_EASTERN_IMG
} from '../data/stateVisuals';
import { VisualCard } from './VisualCard';
import { CinematicPlaceViewer } from './CinematicPlaceViewer';
import { CinematicGallery, CinematicPhotoItem } from './CinematicGallery';
import { getPlaceMultiGallery } from '../data/placeGalleries';
import { getStateCategoryGallery } from '../data/categoryGalleries';
import { getStateFourCategories, getStateImageProfile } from '../data/stateImageDatabase';
import { getStateClimateProfile, StateClimateProfile } from '../data/stateClimateData';
import { 
  X, Bookmark, Share2, Sparkles, Utensils, Shirt, Music, 
  Landmark, Palette, Calendar, Info, ArrowRight, Camera, 
  ZoomIn, ChevronLeft, ChevronRight, Layers, Play, Pause, Film, CheckCircle2, ShieldCheck,
  CloudSun, Thermometer, CloudRain, Snowflake, Sun, Luggage, Wind, Compass, MapPin, Check
} from 'lucide-react';

interface StateModalProps {
  state: StateData | null;
  isOpen: boolean;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (stateId: string) => void;
  onCompareState: (state: StateData) => void;
  initialTab?: 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' | 'art' | 'climate';
}

type TabType = 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' | 'art' | 'climate';

export const StateModal: React.FC<StateModalProps> = ({
  state,
  isOpen,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onCompareState,
  initialTab = 'about',
}) => {
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhotoItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!isOpen) {
      setLightboxPhoto(null);
      setLightboxIndex(0);
    }
  }, [isOpen]);

  const visuals = state ? getStateVisuals(state.id, state.name, state.region) : null;
  const [headerIndex, setHeaderIndex] = useState<number>(0);
  const [isHeaderPlaying, setIsHeaderPlaying] = useState<boolean>(true);

  // Reset header slide index whenever state changes
  useEffect(() => {
    setHeaderIndex(0);
    setIsHeaderPlaying(true);
  }, [state?.id]);

  // Compute 4 canonical state-specific verified category slides for the state modal header
  const headerSlides = useMemo(() => {
    if (!state) return [];
    const fourItems = getStateFourCategories(state.id);
    return fourItems.map((item) => ({
      url: item.url,
      title: item.title,
      subtitle: `${item.subtitle} • ${item.location}`,
      tag: item.category,
      isAiGenerated: item.isAiGenerated,
      source: item.source,
      verificationInfo: item.verificationInfo
    }));
  }, [state]);

  // Auto-advance header slides every 4.5 seconds
  useEffect(() => {
    if (!isHeaderPlaying || headerSlides.length <= 1 || !isOpen) return;
    const interval = setInterval(() => {
      setHeaderIndex((prev) => (prev + 1) % headerSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHeaderPlaying, headerSlides.length, isOpen]);

  const currentHeaderSlide = headerSlides[headerIndex] || headerSlides[0];
  const tabGalleryPhotos: GalleryPhotoItem[] = state ? (
    activeTab === 'places'
      ? state.places.flatMap((place, pIdx) => 
          getPlaceMultiGallery(place, state).map((photo, phIdx) => ({
            id: `place-${state.id}-${pIdx}-${phIdx}`,
            title: `${place.name} — ${photo.tag}`,
            subtitle: `${place.location} · ${photo.tag}`,
            imageUrl: photo.url,
            category: place.isUnesco ? 'UNESCO World Heritage' : place.type,
            description: photo.caption
          }))
        )
      : getStateCategoryGallery(state, activeTab as any).map((item, idx) => ({
          id: `tab-photo-${state.id}-${activeTab}-${idx}`,
          title: item.title,
          subtitle: item.subtitle || `${state.name} Cultural Heritage`,
          imageUrl: item.url,
          category: item.category || item.tag || 'Cultural Heritage',
          description: item.description || ''
        }))
  ) : [];

  const handleCinematicPhotoClick = (item: CinematicPhotoItem, idx: number) => {
    if (!state) return;
    openLightbox({
      id: `cinematic-${activeTab}-${idx}-${Date.now()}`,
      title: item.title,
      subtitle: item.subtitle || `${state.name} Cultural Heritage`,
      imageUrl: item.url,
      category: item.category || item.tag || 'Cultural Heritage',
      description: item.description || ''
    }, idx);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2000);
    }
  };

  const openLightbox = (photo: GalleryPhotoItem, idx: number) => {
    setLightboxPhoto(photo);
    setLightboxIndex(idx);
  };

  const handleNextLightbox = () => {
    if (tabGalleryPhotos.length === 0) return;
    const nextIdx = (lightboxIndex + 1) % tabGalleryPhotos.length;
    setLightboxIndex(nextIdx);
    setLightboxPhoto(tabGalleryPhotos[nextIdx]);
  };

  const handlePrevLightbox = () => {
    if (tabGalleryPhotos.length === 0) return;
    const prevIdx = (lightboxIndex - 1 + tabGalleryPhotos.length) % tabGalleryPhotos.length;
    setLightboxIndex(prevIdx);
    setLightboxPhoto(tabGalleryPhotos[prevIdx]);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxPhoto || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
      if (e.key === 'ArrowRight') handleNextLightbox();
      if (e.key === 'ArrowLeft') handlePrevLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPhoto, lightboxIndex, tabGalleryPhotos, isOpen]);

  if (!isOpen || !state || !visuals) return null;

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'about', label: 'About', icon: <Info className="w-4 h-4" /> },
    { id: 'climate', label: 'Seasonal Climate Guide', icon: <CloudSun className="w-4 h-4 text-amber-600" /> },
    { id: 'culture', label: 'Culture & Customs', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'food', label: 'Famous Food', icon: <Utensils className="w-4 h-4" /> },
    { id: 'dressing', label: 'Traditional Dressing', icon: <Shirt className="w-4 h-4" /> },
    { id: 'festivals', label: 'Festivals', icon: <Calendar className="w-4 h-4" /> },
    { id: 'dance', label: 'Dance & Music', icon: <Music className="w-4 h-4" /> },
    { id: 'places', label: 'Monuments & Temples', icon: <Landmark className="w-4 h-4" /> },
    { id: 'art', label: 'Art & Handicrafts', icon: <Palette className="w-4 h-4" /> },
  ];

  const getTabHumanLabel = (tab: TabType) => {
    switch (tab) {
      case 'about': return 'Heritage Landscapes & Overview';
      case 'climate': return 'Seasonal Climate & Travel Guide';
      case 'culture': return 'Customs & Lifestyle Traditions';
      case 'food': return 'Regional Cuisines & Delicacies';
      case 'dressing': return 'Textiles, Sarees & Attire';
      case 'festivals': return 'Festivals & Celebrations';
      case 'dance': return 'Dance Forms & Musical Instruments';
      case 'places': return 'Monuments, Temples & Heritage Sites';
      case 'art': return 'Artisanal Handicrafts & Paintings';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-[#FAF7F2] w-full max-w-5xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[94vh] text-stone-900"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Header Bar with Cinematic Rotating Multi-Image Heritage Showcase */}
        <div className="relative overflow-hidden min-h-[190px] sm:min-h-[230px] px-6 py-6 sm:px-8 sm:py-8 text-white flex flex-col justify-between group/header">
          {/* Multi-Photo Slideshow Background with Ken-Burns Motion & Smooth Crossfades */}
          {headerSlides.map((slide, idx) => {
            const isActive = idx === headerIndex;
            return (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
                }`}
              >
                <img
                  src={slide.url}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover object-center transform transition-transform duration-5000 ease-out ${
                    isActive ? 'scale-108' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}

          {/* Deep Dark Translucent Gradients for Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-950/50 pointer-events-none" />
          <div 
            className="absolute inset-0 opacity-30 mix-blend-multiply pointer-events-none"
            style={{ backgroundColor: state.mapColor }}
          />

          {/* Top Actions Row */}
          <div className="flex items-center justify-between gap-4 mb-3 relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300">
              <span>{state.region} Region</span>
              <span>·</span>
              <span>{state.isUnionTerritory ? 'Union Territory' : 'State of India'}</span>
            </div>

            <div className="flex items-center gap-2">
              {/* Slideshow Play/Pause Toggle */}
              <button
                onClick={() => setIsHeaderPlaying(!isHeaderPlaying)}
                aria-label={isHeaderPlaying ? 'Pause header slideshow' : 'Play header slideshow'}
                className="p-2 rounded-lg bg-black/40 hover:bg-black/60 border border-white/20 text-white transition-colors cursor-pointer backdrop-blur-sm"
                title={isHeaderPlaying ? 'Pause background rotation' : 'Play background rotation'}
              >
                {isHeaderPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              </button>

              {/* Compare Button */}
              <button
                onClick={() => onCompareState(state)}
                className="px-3 py-1.5 text-xs font-medium bg-black/40 hover:bg-black/60 text-white rounded-lg border border-white/20 transition-colors flex items-center gap-1.5 cursor-pointer backdrop-blur-sm"
                title="Compare with another state"
              >
                <span>Compare</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Bookmark */}
              <button
                onClick={() => onToggleBookmark(state.id)}
                className={`p-2 rounded-lg border transition-colors cursor-pointer backdrop-blur-sm ${
                  isBookmarked
                    ? 'bg-amber-600 border-amber-500 text-white'
                    : 'bg-black/40 hover:bg-black/60 border-white/20 text-white'
                }`}
                title={isBookmarked ? 'Remove from Saved' : 'Save to Destinations'}
                aria-label="Bookmark state"
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                className="p-2 rounded-lg bg-black/40 hover:bg-black/60 border border-white/20 text-white transition-colors cursor-pointer backdrop-blur-sm"
                title="Copy share link"
                aria-label="Share state"
              >
                <Share2 className="w-4 h-4" />
              </button>

              {/* Close */}
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-black/50 hover:bg-black/70 text-white border border-white/20 transition-colors cursor-pointer ml-1 backdrop-blur-sm"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Copied alert toast */}
          {copiedNotification && (
            <div className="absolute top-4 right-24 bg-emerald-700 text-white text-xs px-3 py-1.5 rounded shadow-md animate-in fade-in z-20">
              Link copied to clipboard!
            </div>
          )}

          {/* Left/Right Slide Arrows (Visible on hover) */}
          <button
            onClick={() => setHeaderIndex((prev) => (prev - 1 + headerSlides.length) % headerSlides.length)}
            aria-label="Previous landmark photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 opacity-0 group-hover/header:opacity-100 transition-opacity backdrop-blur-xs cursor-pointer shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setHeaderIndex((prev) => (prev + 1) % headerSlides.length)}
            aria-label="Next landmark photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 opacity-0 group-hover/header:opacity-100 transition-opacity backdrop-blur-xs cursor-pointer shadow-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* State Title & Tagline with Dynamic Multi-Image Caption Pill & Dots */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white drop-shadow-sm">
                {state.name}
              </h2>
              <p className="font-serif italic text-amber-200 text-base sm:text-lg">
                "{state.tagline}"
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-stone-200 pt-1">
                <span>Capital: <strong className="text-white">{state.capital}</strong></span>
                <span>·</span>
                <span>Official Language: <strong className="text-white">{state.about.officialLanguage}</strong></span>
                {state.about.secondaryLanguages && (
                  <>
                    <span>·</span>
                    <span>Dialects: {state.about.secondaryLanguages}</span>
                  </>
                )}
              </div>
            </div>

            {/* Dynamic Cinematic Photo Caption Pill & Slide Indicators */}
            <div className="flex flex-col items-start sm:items-end gap-2 self-start sm:self-end">
              <div className="flex flex-col items-start sm:items-end gap-1">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/65 border border-white/25 backdrop-blur-md text-xs text-amber-200/95 shadow-md">
                  <Film className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-pulse" />
                  <span className="font-semibold text-amber-300">
                    {currentHeaderSlide?.tag}
                  </span>
                  <span className="text-stone-400">·</span>
                  <span className="truncate max-w-[200px] sm:max-w-xs font-medium text-white">
                    {currentHeaderSlide?.title}
                  </span>
                  <span className="text-stone-400 font-mono text-[10px]">
                    {headerIndex + 1}/{headerSlides.length}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/50 border border-white/10 text-[10px] text-stone-300 font-mono">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span className="truncate max-w-[220px]">
                    {currentHeaderSlide?.source || 'Verified Heritage Archive'}
                  </span>
                  <span>•</span>
                  <span className={currentHeaderSlide?.isAiGenerated ? 'text-purple-300 font-bold' : 'text-emerald-300 font-bold'}>
                    {currentHeaderSlide?.isAiGenerated ? 'AI Visual Reconstruction' : 'Archival Photograph'}
                  </span>
                </div>
              </div>

              {/* Slide Indicator Dots */}
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-xs border border-white/10">
                {headerSlides.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setHeaderIndex(dotIdx)}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      dotIdx === headerIndex
                        ? 'w-5 bg-amber-400'
                        : 'w-1.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Ribbon */}
        <div className="bg-stone-100/95 border-b border-stone-200 px-4 sm:px-8 overflow-x-auto scrollbar-none flex items-center gap-1 sm:gap-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'border-amber-700 text-amber-800 bg-white font-semibold shadow-2xs'
                    : 'border-transparent text-stone-600 hover:text-stone-900 hover:border-stone-300'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-10">
          {/* TAB 1: ABOUT THE STATE */}
          {activeTab === 'about' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Overview & Cultural Identity
                  </h3>
                  <p className="text-base text-stone-700 leading-relaxed font-sans first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-amber-800">
                    {state.about.introduction}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <CinematicGallery
                    title="Heritage Horizons & Shrines"
                    subtitle={`Curated landmarks of ${state.name}`}
                    photos={getStateCategoryGallery(state, 'about')}
                    aspectRatio="video"
                    badge="Landmark Archive"
                    onPhotoClick={handleCinematicPhotoClick}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-200">
                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs">
                  <h4 className="font-serif font-bold text-base text-amber-900 mb-2">
                    Historical Background
                  </h4>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {state.about.historicalBackground}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs">
                  <h4 className="font-serif font-bold text-base text-amber-900 mb-2">
                    Cultural Identity & Ethos
                  </h4>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {state.about.culturalIdentity}
                  </p>
                </div>
              </div>

              <div className="bg-amber-50/60 p-5 rounded-xl border border-amber-200/60">
                <h4 className="font-serif font-bold text-base text-amber-950 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-700" />
                  <span>Important Living Traditions</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {state.about.importantTraditions.map((trad, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 text-xs font-medium text-amber-900 bg-white border border-amber-200 rounded-lg shadow-2xs"
                    >
                      {trad}
                    </span>
                  ))}
                </div>
              </div>

              {/* Four Verified State-Specific Pillars Showcase */}
              <div className="pt-4 border-t border-stone-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-700" />
                      <span>Four Distinct Cultural Pillars of {state.name}</span>
                    </h4>
                    <p className="text-xs text-stone-500">
                      State-exclusive verified repository: Landmarks, Ancient Architecture, Cultural Ethos & Geography
                    </p>
                  </div>
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 self-start sm:self-auto">
                    ✓ Verified Exclusive to {state.name}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {getStateFourCategories(state.id).map((pillar, pIdx) => (
                    <div
                      key={pIdx}
                      onClick={() => openLightbox({
                        id: `pillar-${state.id}-${pIdx}`,
                        title: pillar.title,
                        subtitle: `${pillar.subtitle} • ${pillar.location}`,
                        imageUrl: pillar.url,
                        category: pillar.category,
                        description: `${pillar.description} (Source: ${pillar.source} — ${pillar.isAiGenerated ? 'AI Visual Reconstruction' : 'Archival Photograph'})`
                      }, pIdx)}
                      className="bg-white rounded-xl border border-stone-200/90 hover:border-amber-400 overflow-hidden shadow-2xs hover:shadow-md transition-all group cursor-pointer flex flex-col"
                    >
                      <div className="relative aspect-video overflow-hidden bg-stone-900">
                        <img
                          src={pillar.url}
                          alt={pillar.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur-xs text-[10px] font-semibold text-amber-300">
                          {pillar.category}
                        </div>
                        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 backdrop-blur-xs text-[9px] font-mono text-stone-300">
                          {pillar.isAiGenerated ? 'AI Visual' : 'Archival'}
                        </div>
                      </div>

                      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <h5 className="font-serif font-bold text-sm text-stone-900 group-hover:text-amber-800 transition-colors line-clamp-1">
                            {pillar.title}
                          </h5>
                          <p className="text-[11px] text-amber-800 font-medium line-clamp-1">
                            {pillar.subtitle}
                          </p>
                          <p className="text-xs text-stone-600 line-clamp-2 mt-1 leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-500">
                          <span className="truncate max-w-[130px] font-mono" title={pillar.source}>
                            {pillar.source}
                          </span>
                          <span className="text-emerald-700 font-semibold shrink-0">
                            Exclusive to {state.id}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: SEASONAL CLIMATE & TRAVEL GUIDE */}
          {activeTab === 'climate' && (() => {
            const climateProfile = getStateClimateProfile(state.id);

            return (
              <div className="space-y-8 animate-in fade-in-50 duration-150">
                {/* 1. Master Seasonal Climate Banner */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 text-white p-6 sm:p-8 shadow-lg border border-amber-500/30">
                  <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
                          <CloudSun className="w-3.5 h-3.5 text-amber-400" />
                          <span>{climateProfile.climateType}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-stone-200 text-xs font-mono">
                          <MapPin className="w-3 h-3 text-amber-400" />
                          <span>{state.name} Travel Weather</span>
                        </span>
                      </div>

                      <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-amber-100 tracking-wide">
                        Seasonal Climate & Travel Planning Guide
                      </h3>

                      <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-sans">
                        {climateProfile.overview}
                      </p>
                    </div>

                    {/* Best Time to Visit Feature Badge */}
                    <div className="shrink-0 bg-black/40 border border-amber-400/40 rounded-xl p-5 backdrop-blur-md text-center sm:text-left space-y-1.5 shadow-md">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400 block">
                        Recommended Visit Window
                      </span>
                      <div className="font-serif font-bold text-xl sm:text-2xl text-white">
                        {climateProfile.idealSeason}
                      </div>
                      <p className="text-xs text-stone-300 flex items-center justify-center sm:justify-start gap-1 pt-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Peak weather & living cultural festivities</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Three Distinct Seasonal Travel Breakdown Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Peak Season */}
                  <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
                          <Sun className="w-3.5 h-3.5 text-amber-600" />
                          <span>Peak Season</span>
                        </span>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          Ideal Travel
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-base text-stone-900">
                        {climateProfile.peakSeason.months}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {climateProfile.peakSeason.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-500 font-medium">
                      ✓ Best for temple tours, outdoor monument visits, and cultural festivals
                    </div>
                  </div>

                  {/* Shoulder Season */}
                  <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                          <Wind className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Shoulder Season</span>
                        </span>
                        <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          Lush & Serene
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-base text-stone-900">
                        {climateProfile.shoulderSeason.months}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {climateProfile.shoulderSeason.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-500 font-medium">
                      ✓ Moderate crowds, blooming landscapes, and scenic photography
                    </div>
                  </div>

                  {/* Monsoon Season */}
                  <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200">
                          <CloudRain className="w-3.5 h-3.5 text-sky-600" />
                          <span>Monsoon / Low Season</span>
                        </span>
                        <span className="text-xs font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                          Surging Waters
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-base text-stone-900">
                        {climateProfile.monsoonSeason.months}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {climateProfile.monsoonSeason.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-500 font-medium">
                      ✓ Best for waterfalls, backwaters, and Ayurvedic rejuvenation therapies
                    </div>
                  </div>
                </div>

                {/* 3. 12-Month Average Monthly Temperature Ranges & Rainfall Matrix */}
                <div className="bg-white p-6 sm:p-7 rounded-2xl border border-stone-200 shadow-xs space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
                        <Thermometer className="w-5 h-5 text-amber-700" />
                        <span>12-Month Average Temperature Ranges & Rainfall Pattern</span>
                      </h4>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Historical climatological averages: Daily maximum (High) and minimum (Low) temperatures in °C
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-stone-600">
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                        <span>Ideal / Best</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                        <span>Great / Good</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                        <span>Hot / Peak Rain</span>
                      </span>
                    </div>
                  </div>

                  {/* Monthly Visual Bar & Metric Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {climateProfile.monthlyTemps.map((m, idx) => {
                      const isIdeal = m.travelRating === 'Best';
                      const isGood = m.travelRating === 'Great' || m.travelRating === 'Good';
                      const ratingColor = isIdeal
                        ? 'bg-emerald-600 text-white'
                        : isGood
                        ? 'bg-amber-600 text-white'
                        : 'bg-stone-700 text-white';

                      return (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 transition-all ${
                            isIdeal
                              ? 'bg-emerald-50/50 border-emerald-300 ring-1 ring-emerald-400/20 shadow-xs'
                              : 'bg-stone-50/70 border-stone-200 hover:border-amber-300'
                          }`}
                        >
                          {/* Month and Season Label */}
                          <div className="flex items-center justify-between">
                            <span className="font-serif font-bold text-sm text-stone-900">
                              {m.month}
                            </span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${ratingColor}`}>
                              {m.travelRating}
                            </span>
                          </div>

                          {/* Temperature Display */}
                          <div className="space-y-1">
                            <div className="flex items-baseline justify-between text-xs font-mono font-semibold">
                              <span className="text-rose-600">{m.avgHigh}°C</span>
                              <span className="text-stone-400 text-[10px]">to</span>
                              <span className="text-sky-700">{m.avgLow}°C</span>
                            </div>

                            {/* Dual-Color Temperature Bar */}
                            <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden flex">
                              <div
                                style={{ width: `${Math.min(Math.max((m.avgLow / 45) * 100, 10), 50)}%` }}
                                className="bg-sky-400 h-full"
                                title={`Average Low: ${m.avgLow}°C`}
                              />
                              <div
                                style={{ width: `${Math.min(Math.max(((m.avgHigh - m.avgLow) / 45) * 100, 20), 80)}%` }}
                                className="bg-gradient-to-r from-amber-400 to-rose-500 h-full"
                                title={`Average High: ${m.avgHigh}°C`}
                              />
                            </div>
                          </div>

                          {/* Rainfall & Season Tags */}
                          <div className="pt-2 border-t border-stone-200/70 flex items-center justify-between text-[10px]">
                            <span className="text-stone-500 truncate" title={m.season}>
                              {m.season}
                            </span>
                            <span className={`font-semibold ${
                              m.rainfall === 'Heavy' || m.rainfall === 'Very Heavy'
                                ? 'text-sky-700'
                                : m.rainfall === 'Moderate'
                                ? 'text-amber-700'
                                : 'text-stone-500'
                            }`}>
                              {m.rainfall}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Packing Recommendations & Seasonal Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Packing Essentials */}
                  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-4">
                    <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                      <Luggage className="w-4 h-4 text-amber-700" />
                      <span>Recommended Packing Advice for {state.name}</span>
                    </h4>

                    <div className="space-y-3 text-xs sm:text-sm">
                      <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 space-y-1">
                        <div className="font-semibold text-amber-950 flex items-center gap-1.5">
                          <Sun className="w-3.5 h-3.5 text-amber-600" />
                          <span>Summer Essentials (Mar–Jun)</span>
                        </div>
                        <p className="text-stone-600 leading-relaxed">
                          {climateProfile.packingAdvice.summer}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-sky-50/60 border border-sky-200/60 space-y-1">
                        <div className="font-semibold text-sky-950 flex items-center gap-1.5">
                          <CloudRain className="w-3.5 h-3.5 text-sky-600" />
                          <span>Monsoon Essentials (Jun–Sep)</span>
                        </div>
                        <p className="text-stone-600 leading-relaxed">
                          {climateProfile.packingAdvice.monsoon}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200/60 space-y-1">
                        <div className="font-semibold text-indigo-950 flex items-center gap-1.5">
                          <Snowflake className="w-3.5 h-3.5 text-indigo-600" />
                          <span>Winter Essentials (Oct–Feb)</span>
                        </div>
                        <p className="text-stone-600 leading-relaxed">
                          {climateProfile.packingAdvice.winter}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Seasonal Highlights & Experiences */}
                  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-4">
                    <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-amber-700" />
                      <span>What to Experience Across Seasons</span>
                    </h4>

                    <div className="space-y-3 text-xs sm:text-sm">
                      <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                        <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-amber-500" />
                          <span>Winter Season Highlights</span>
                        </div>
                        <p className="text-stone-600 leading-relaxed">
                          {climateProfile.seasonalHighlights.winter}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                        <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span>Monsoon Season Highlights</span>
                        </div>
                        <p className="text-stone-600 leading-relaxed">
                          {climateProfile.seasonalHighlights.monsoon}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                        <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-500" />
                          <span>Summer Season Highlights</span>
                        </div>
                        <p className="text-stone-600 leading-relaxed">
                          {climateProfile.seasonalHighlights.summer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TAB 2: TRADITIONAL CULTURE */}
          {activeTab === 'culture' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                      <h3 className="font-serif text-lg font-bold text-amber-900">
                        Traditional Customs
                      </h3>
                      <ul className="space-y-2 text-sm text-stone-700">
                        {state.culture.customs.map((custom, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-600 font-bold">·</span>
                            <span>{custom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                      <h3 className="font-serif text-lg font-bold text-amber-900">
                        Cultural Practices
                      </h3>
                      <ul className="space-y-2 text-sm text-stone-700">
                        {state.culture.practices.map((practice, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-600 font-bold">·</span>
                            <span>{practice}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                    <h3 className="font-serif text-lg font-bold text-amber-900">
                      Folk Traditions & Lore
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-700">
                      {state.culture.folkTraditions.map((folk, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-200/60">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{folk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-4">
                  <CinematicGallery
                    title="Living Customs & Folklore"
                    subtitle={`Cultural traditions of ${state.name}`}
                    photos={getStateCategoryGallery(state, 'culture')}
                    aspectRatio="portrait"
                    badge="Folklore Archive"
                    onPhotoClick={handleCinematicPhotoClick}
                  />
                  <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200/60 text-xs text-stone-700">
                    <strong className="text-amber-950 block mb-1">Local Lifestyle:</strong>
                    {state.culture.localLifestyle}
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-stone-100/70 border border-stone-200">
                <h4 className="font-serif font-bold text-stone-900 mb-1">Traditional Celebrations</h4>
                <p className="text-sm text-stone-700 leading-relaxed">{state.culture.traditionalCelebrations}</p>
              </div>
            </div>
          )}

          {/* TAB 3: FAMOUS FOOD */}
          {activeTab === 'food' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Authentic Regional Cuisines of {state.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500">
                    Gastronomic traditions rooted in geography, climate, and sacred kitchen lore
                  </p>
                </div>
              </div>

              {/* Showcase Banner on top */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-stone-900 text-white rounded-2xl overflow-hidden shadow-sm">
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Gastronomic Showcase
                  </span>
                  <h4 className="font-cinzel text-2xl font-bold text-white">
                    Signature Flavors of {state.name}
                  </h4>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    Prepared with authentic spices, heritage slow-cooking methods, and deep respect for seasonal produce.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {state.food.map((f, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 bg-white/10 rounded-md text-amber-200 border border-white/10">
                        {f.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 p-2 sm:p-4">
                  <CinematicGallery
                    title="Gastronomic Heritage"
                    subtitle={`Indigenous delicacies of ${state.name}`}
                    photos={getStateCategoryGallery(state, 'food')}
                    aspectRatio="video"
                    badge="Culinary Reel"
                    onPhotoClick={handleCinematicPhotoClick}
                  />
                </div>
              </div>

              {/* Individual Food Dish Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {state.food.map((dish, idx) => {
                  const dishImage = resolveDishImage(dish, state, visuals);
                  return (
                    <div 
                      key={idx}
                      className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between group"
                    >
                      <div className="h-40 w-full overflow-hidden relative">
                        <img
                          src={dishImage}
                          alt={dish.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-amber-300 drop-shadow">
                          Authentic Regional Delicacy
                        </span>
                      </div>
                      <div className="p-5 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-lg font-bold text-stone-900">
                          {dish.name}
                        </h4>
                        <Utensils className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                      </div>

                      <p className="text-sm text-stone-600 leading-relaxed">
                        {dish.description}
                      </p>
                    </div>

                    <div className="p-4 bg-amber-50/60 border-t border-amber-100 text-xs text-amber-900 font-medium">
                      <span className="font-bold text-amber-950 block mb-0.5">Cultural Importance:</span>
                      {dish.culturalImportance}
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          )}

          {/* TAB 4: TRADITIONAL DRESSING STYLE */}
          {activeTab === 'dressing' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mb-1">
                      Traditional Attire & Textiles of {state.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500">
                      {state.dressing.culturalSignificance}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-2">
                      <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider">Men's Attire</span>
                      <h4 className="font-serif text-base font-bold text-stone-900">
                        {state.dressing.menClothing.name}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {state.dressing.menClothing.description}
                      </p>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-2">
                      <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider">Women's Attire</span>
                      <h4 className="font-serif text-base font-bold text-stone-900">
                        {state.dressing.womenClothing.name}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {state.dressing.womenClothing.description}
                      </p>
                      {state.dressing.womenClothing.sareeStyles && (
                        <div className="pt-2 text-[11px] text-stone-500 border-t border-stone-100">
                          <strong className="text-stone-700">Draping Style:</strong> {state.dressing.womenClothing.sareeStyles}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                    <h4 className="font-serif font-bold text-base text-amber-950">
                      Regional Handloom Weaves & Fabric Art
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {state.dressing.regionalTextiles.map((textile, idx) => (
                        <div key={idx} className="p-3 bg-stone-50 rounded-lg border border-stone-200/60">
                          <h5 className="font-serif font-bold text-sm text-stone-900 mb-1">{textile.name}</h5>
                          <p className="text-xs text-stone-600 leading-relaxed">{textile.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <CinematicGallery
                    title="Men's & Women's Cultural Attire"
                    subtitle={`Authentic attire & handlooms of ${state.name}`}
                    photos={getStateCategoryGallery(state, 'dressing')}
                    aspectRatio="portrait"
                    badge="Attire & Loom"
                    onPhotoClick={handleCinematicPhotoClick}
                  />

                  <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/70 text-xs text-stone-800 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-amber-950 font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                      <span>Men's Cultural Attire Tradition</span>
                    </div>
                    <p className="text-stone-700 leading-relaxed">
                      <strong className="text-stone-900">{state.dressing.menClothing.name}:</strong> {state.dressing.menClothing.description}
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-stone-200 text-xs">
                    <h4 className="font-serif font-bold text-sm text-amber-950 mb-2">Traditional Ornaments & Jewelry</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {state.dressing.traditionalOrnaments.map((ornament, idx) => (
                        <span 
                          key={idx}
                          className="px-2.5 py-1 text-xs font-medium bg-stone-50 text-stone-800 rounded border border-stone-200 shadow-2xs"
                        >
                          {ornament}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: FAMOUS FESTIVALS */}
          {activeTab === 'festivals' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Festivals & Grand Celebrations of {state.name}
                  </h3>
                  <p className="text-sm text-stone-600">
                    Sacred seasons honoring cosmic alignments, agricultural fertility, and ancient mythology.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <VisualCard
                    src={state.festivals[0] ? resolveFestivalImage(state.festivals[0], state, visuals) : visuals.topics.festivalImage}
                    alt={`Festival Celebrations in ${state.name}`}
                    title={state.festivals[0]?.name || 'Grand Festival'}
                    subtitle={`${state.festivals[0]?.timeOfYear || 'Seasonal'} Celebration`}
                    category="Festival Reference"
                    aspectRatio="video"
                    badge="Visual Reference"
                    onClick={() => {
                      if (tabGalleryPhotos[0]) openLightbox(tabGalleryPhotos[0], 0);
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {state.festivals.map((fest, idx) => {
                  const festImage = resolveFestivalImage(fest, state, visuals);
                  return (
                    <div 
                      key={idx}
                      className="bg-white rounded-xl border border-stone-200 p-5 shadow-2xs flex flex-col justify-between space-y-4 hover:border-amber-400 transition-colors group overflow-hidden"
                    >
                      <div className="h-44 w-[calc(100%+2.5rem)] -mt-5 -mx-5 mb-2 overflow-hidden relative">
                        <img
                          src={festImage}
                          alt={fest.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-amber-300 drop-shadow">
                          Authentic Regional Festival
                        </span>
                      </div>
                      <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                          {fest.timeOfYear}
                        </span>
                        <Calendar className="w-4 h-4 text-stone-400" />
                      </div>
                      <h4 className="font-serif text-xl font-bold text-stone-900 mt-2 mb-2">
                        {fest.name}
                      </h4>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {fest.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-100 text-xs text-stone-700">
                      <strong className="text-amber-900">Cultural Importance:</strong> {fest.culturalImportance}
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          )}

          {/* TAB 6: DANCE AND MUSIC */}
          {activeTab === 'dance' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-gradient-to-r from-amber-900 to-stone-900 text-white rounded-2xl overflow-hidden shadow-md items-center">
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Highlight Performing Art</span>
                  </div>
                  <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white">
                    {state.danceMusic.highlightDance.name}
                  </h3>
                  <p className="text-sm text-amber-100/90 leading-relaxed font-sans">
                    {state.danceMusic.highlightDance.description}
                  </p>
                  <div className="pt-2 text-xs text-amber-300">
                    Category: <strong>{state.danceMusic.highlightDance.category} Performance</strong>
                  </div>
                </div>

                <div className="lg:col-span-5 p-2 sm:p-4">
                  <CinematicGallery
                    title="Performing Arts Archive"
                    subtitle={`Living classical & folk dances of ${state.name}`}
                    photos={getStateCategoryGallery(state, 'dance')}
                    aspectRatio="video"
                    badge="Performing Arts"
                    onPhotoClick={handleCinematicPhotoClick}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                  <h4 className="font-serif font-bold text-base text-amber-900">
                    Classical Dance Forms
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {state.danceMusic.classicalDances.map((d, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-semibold bg-amber-50 text-amber-900 rounded-md border border-amber-200">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                  <h4 className="font-serif font-bold text-base text-amber-900">
                    Folk Dance Forms
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {state.danceMusic.folkDances.map((d, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-medium bg-stone-100 text-stone-800 rounded-md border border-stone-200">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                <h4 className="font-serif font-bold text-base text-stone-900">
                  Traditional Musical Instruments & Heritage
                </h4>
                <p className="text-sm text-stone-600 leading-relaxed mb-3">
                  {state.danceMusic.musicalTraditions}
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
                  {state.danceMusic.instruments.map((inst, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium bg-stone-50 text-stone-700 rounded-md border border-stone-200">
                      {inst}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: HISTORICAL PLACES AND TEMPLES */}
          {activeTab === 'places' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Historical Monuments & Sacred Temples of {state.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500">
                    Stone chronicles of imperial dynasties, spiritual sanctuaries, and UNESCO World Heritage sites
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                {state.places.map((place, idx) => (
                  <div 
                    key={idx}
                    className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-xs space-y-6 hover:border-amber-400 transition-colors"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-6 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-serif text-2xl font-bold text-stone-900">
                            {place.name}
                          </h4>
                          {place.isUnesco && (
                            <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded bg-amber-700 text-white shadow-2xs">
                              UNESCO World Heritage
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-semibold uppercase tracking-wider text-amber-800 flex items-center gap-2">
                          <span>{place.location}</span>
                          <span>·</span>
                          <span>{place.type}</span>
                        </div>

                        <p className="text-sm text-stone-700 leading-relaxed font-sans">
                          {place.historicalDescription}
                        </p>

                        <div className="pt-3 flex flex-col gap-2.5 text-xs border-t border-stone-100">
                          <div className="bg-stone-50 p-3 rounded-lg border border-stone-200/70">
                            <strong className="text-stone-900 block mb-0.5">Architectural Style & Master Masonry:</strong>
                            <span className="text-stone-700">{place.architecturalStyle}</span>
                          </div>
                          <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-200/60 text-amber-950">
                            <strong className="block mb-0.5 text-amber-900">Cultural & Spiritual Significance:</strong>
                            <span>{place.culturalImportance}</span>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-6">
                        <CinematicPlaceViewer
                          place={place}
                          state={state}
                          onOpenLightbox={(photo) => {
                            openLightbox({
                              id: `cinematic-${place.name.replace(/\s+/g, '-').toLowerCase()}-${idx}`,
                              title: photo.title,
                              subtitle: photo.subtitle,
                              imageUrl: photo.url,
                              category: photo.category,
                              description: photo.description
                            }, 0);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: ART AND HANDICRAFTS */}
          {activeTab === 'art' && (
            <div className="space-y-6 animate-in fade-in-50 duration-150">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Art, Metallurgy & Handicrafts of {state.name}
                  </h3>
                  <p className="text-sm text-stone-600">
                    Centuries of guild mastery in stone, metal, natural dyes, silk fibers, and woodcarving.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <CinematicGallery
                    title="Artisanal Mastery & Metallurgy"
                    subtitle={`Guild traditions of ${state.name}`}
                    photos={getStateCategoryGallery(state, 'art')}
                    aspectRatio="video"
                    badge="Handicraft Reel"
                    onPhotoClick={handleCinematicPhotoClick}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {state.artHandicrafts.map((craft, idx) => {
                  const craftImage = resolveArtImage(craft.name, state, visuals);
                  return (
                    <div 
                      key={idx}
                      className="bg-white rounded-xl border border-stone-200 p-5 shadow-2xs flex flex-col justify-between space-y-3 group overflow-hidden"
                    >
                      <div className="h-40 w-[calc(100%+2.5rem)] -mt-5 -mx-5 mb-3 overflow-hidden relative">
                        <img
                          src={craftImage}
                          alt={craft.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-amber-300 drop-shadow">
                          {craft.type} Craft
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-stone-100 text-stone-700 border border-stone-200">
                            {craft.type}
                          </span>
                          <Palette className="w-4 h-4 text-amber-600" />
                        </div>
                        <h4 className="font-serif text-lg font-bold text-stone-900 mb-2">
                          {craft.name}
                        </h4>
                        <p className="text-sm text-stone-600 leading-relaxed">
                          {craft.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 text-xs text-amber-900">
                        <strong>Cultural Importance:</strong> {craft.culturalImportance}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* DYNAMIC PHOTO GALLERY GRID (NEW USER FEATURE) */}
          {tabGalleryPhotos.length > 0 && (
            <div className="pt-8 border-t border-stone-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-amber-600/10 text-amber-800">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg text-stone-900">
                      Visual Archive: {getTabHumanLabel(activeTab)}
                    </h4>
                    <p className="text-xs text-stone-500">
                      Curated high-resolution photographic references for {state.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <Layers className="w-3.5 h-3.5 text-amber-600" />
                  <span>{tabGalleryPhotos.length} Visual References · Click to enlarge</span>
                </div>
              </div>

              {/* Dynamic Photo Gallery Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tabGalleryPhotos.map((photo, pIdx) => (
                  <div
                    key={photo.id}
                    onClick={() => openLightbox(photo, pIdx)}
                    className="group relative bg-stone-950 rounded-xl overflow-hidden aspect-[16/10] cursor-pointer shadow-xs hover:shadow-lg transition-all duration-300 border border-stone-200 hover:border-amber-400"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                    {/* Top right zoom button */}
                    <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>

                    {/* Content text */}
                    <div className="absolute bottom-0 inset-x-0 p-3.5 text-white space-y-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                        {photo.category}
                      </span>
                      <h5 className="font-serif font-bold text-sm text-white group-hover:text-amber-200 transition-colors line-clamp-1">
                        {photo.title}
                      </h5>
                      <p className="text-[11px] text-stone-300 line-clamp-1 font-sans">
                        {photo.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="px-6 py-4 bg-stone-100/90 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600">
          <div>
            Exploring <strong className="text-stone-900">{state.name}</strong> · Bharat Darshan Cultural Archive
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-lg transition-colors cursor-pointer"
          >
            Close Explorer
          </button>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX FOR GALLERY PHOTOS */}
      {lightboxPhoto && (
        <div 
          className="fixed inset-0 z-60 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          {/* Close Lightbox */}
          <button
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-colors cursor-pointer"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Prev Button */}
          <button
            onClick={handlePrevLightbox}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-colors cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Navigation Next Button */}
          <button
            onClick={handleNextLightbox}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-colors cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="bg-[#FAF7F2] rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-stone-200 relative text-stone-900 max-h-[90vh] flex flex-col">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-stone-950 overflow-hidden flex items-center justify-center">
              <img
                src={lightboxPhoto.imageUrl}
                alt={lightboxPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 space-y-2 bg-[#FAF7F2] overflow-y-auto">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  {lightboxPhoto.category} · {state.name}
                </span>

                <span className="text-xs text-stone-500 font-mono">
                  {lightboxIndex + 1} of {tabGalleryPhotos.length}
                </span>
              </div>

              <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-stone-900">
                {lightboxPhoto.title}
              </h3>

              <p className="text-xs sm:text-sm text-stone-600 font-serif italic">
                {lightboxPhoto.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans pt-1 border-t border-stone-200">
                {lightboxPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
