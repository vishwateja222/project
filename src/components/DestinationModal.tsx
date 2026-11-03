import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  MapPin,
  Compass,
  Navigation,
  Calendar,
  Sparkles,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ExternalLink,
  ShieldCheck,
  Plane,
  Train,
  Car,
  Clock,
  BookOpen,
  Landmark,
  Share2,
  Check,
  AlertCircle
} from 'lucide-react';
import { DestinationItem, getDirectionsUrl } from '../data/destinationsDatabase';

interface DestinationModalProps {
  destination: DestinationItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectState?: (stateId: string) => void;
}

type TabType = 'overview' | 'history' | 'architecture' | 'culture' | 'nearby' | 'directions';

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  isOpen,
  onClose,
  onSelectState
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [lightboxZoom, setLightboxZoom] = useState<number>(1);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [customOrigin, setCustomOrigin] = useState<string>('');
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Check prefers-reduced-motion
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Auto-slide photos when playing
  useEffect(() => {
    if (!destination || !isOpen || !isPlaying || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentPhotoIdx((prev) => (prev + 1) % destination.photos.length);
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [destination, isOpen, isPlaying, prefersReducedMotion]);

  // Reset photo index and tab when destination changes
  useEffect(() => {
    if (destination) {
      setCurrentPhotoIdx(0);
      setActiveTab('overview');
      setCustomOrigin('');
      setGeoError(null);
      setLightboxZoom(1);
    }
  }, [destination]);

  // Keyboard navigation (Escape to close, Left/Right arrow to cycle photos)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
          setLightboxZoom(1);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight' && destination) {
        setCurrentPhotoIdx((prev) => (prev + 1) % destination.photos.length);
      } else if (e.key === 'ArrowLeft' && destination) {
        setCurrentPhotoIdx((prev) => (prev - 1 + destination.photos.length) % destination.photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isLightboxOpen, destination, onClose]);

  if (!isOpen || !destination) return null;

  const currentPhoto = destination.photos[currentPhotoIdx] || destination.photos[0];
  const totalPhotos = destination.photos.length;

  const handleNextPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev + 1) % totalPhotos);
  };

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const originCoord = `${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)}`;
        setCustomOrigin(originCoord);
      },
      () => {
        setIsLocating(false);
        setGeoError('Could not retrieve GPS location. You can type any city name below.');
      },
      { timeout: 8000 }
    );
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${destination.name} — Bharat Darshan`,
        text: `Explore ${destination.name} (${destination.location}) on Bharat Darshan: ${destination.tagline}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const openGoogleMapsDirections = (origin?: string) => {
    const url = getDirectionsUrl(destination, origin || customOrigin);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="destination-title"
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF7F2] rounded-2xl shadow-2xl border border-amber-900/20 overflow-hidden flex flex-col max-h-[94vh] text-stone-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ========================================================================= */}
        {/* HEADER: Title, Badges & GET DIRECTIONS Primary CTA                        */}
        {/* ========================================================================= */}
        <div className="relative bg-gradient-to-r from-stone-900 via-stone-800 to-amber-950 text-amber-50 px-5 py-5 sm:px-8 sm:py-6 border-b border-amber-900/40">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30">
                  {destination.category}
                </span>

                <button
                  onClick={() => onSelectState && onSelectState(destination.stateId)}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-stone-200 transition-colors cursor-pointer border border-white/10"
                >
                  {destination.stateName}
                </button>

                {destination.unescoStatus && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    UNESCO Heritage
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-3 flex-wrap">
                <h1 id="destination-title" className="text-2xl sm:text-3xl md:text-4xl font-cinzel font-bold text-amber-100 tracking-wide">
                  {destination.name}
                </h1>
                {destination.nativeName && (
                  <span className="font-serif text-amber-200/80 text-lg sm:text-xl italic">
                    ({destination.nativeName})
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{destination.location}</span>
                <span className="text-stone-500">·</span>
                <span className="text-stone-400">{destination.district}</span>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-2.5 shrink-0">
              {/* PRIMARY GET DIRECTIONS ACTION BUTTON */}
              <button
                onClick={() => openGoogleMapsDirections()}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer ring-2 ring-amber-400/30"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>GET DIRECTIONS</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </button>

              <button
                onClick={handleShare}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors cursor-pointer"
                title="Share this destination"
                aria-label="Share this destination"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              </button>

              <button
                onClick={onClose}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close destination modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sub-Tabs Navigation */}
          <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1 text-xs sm:text-sm scrollbar-none">
            {[
              { id: 'overview', label: 'Overview & Photos', icon: Sparkles },
              { id: 'history', label: 'History & Lore', icon: BookOpen },
              { id: 'architecture', label: 'Architecture', icon: Landmark },
              { id: 'culture', label: 'Culture & Attire', icon: Sparkles },
              { id: 'nearby', label: 'Nearby Attractions', icon: Compass },
              { id: 'directions', label: 'Directions & Travel', icon: Navigation }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-amber-600 text-white shadow-sm font-semibold'
                      : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BODY: Scrollable Tab Content                                              */}
        {/* ========================================================================= */}
        <div className="overflow-y-auto p-4 sm:p-6 md:p-8 space-y-8 flex-1">
          {/* TAB 1: OVERVIEW & 6-10+ CINEMATIC PHOTO GALLERY */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Tagline Banner */}
              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-serif italic text-base sm:text-lg text-amber-950 font-medium">
                    "{destination.tagline}"
                  </p>
                  <p className="text-xs text-stone-600 mt-1">
                    Geographic coordinates: {destination.geoCoordinates.lat}° N, {destination.geoCoordinates.lng}° E · {destination.location}
                  </p>
                </div>
              </div>

              {/* CINEMATIC MULTIPLE-IMAGE GALLERY (6-10+ Photos) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-lg text-stone-900">
                      Cinematic Photo Archive
                    </h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                      {totalPhotos} Perspectives
                    </span>
                  </div>

                  <div className="text-xs text-stone-500 hidden sm:block">
                    Auto-sliding slideshow with Ken Burns zoom · Click to enlarge
                  </div>
                </div>

                {/* Main Slideshow Frame */}
                <div
                  className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-stone-950 border border-stone-300/80 shadow-lg group cursor-pointer"
                  onClick={() => setIsLightboxOpen(true)}
                >
                  {/* Photo Display with Crossfade */}
                  {destination.photos.map((photo, pIdx) => {
                    const isActive = pIdx === currentPhotoIdx;
                    return (
                      <div
                        key={pIdx}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                          isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                      >
                        <img
                          src={photo.url}
                          alt={photo.title}
                          className={`w-full h-full object-cover object-center transition-transform duration-5000 ease-out ${
                            isActive && !prefersReducedMotion ? 'scale-106' : 'scale-100'
                          }`}
                        />
                      </div>
                    );
                  })}

                  {/* Deep Scrim for contrast */}
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/25 to-black/35 pointer-events-none" />

                  {/* Top Overlay Badge & Controls */}
                  <div className="absolute top-3 inset-x-3 z-30 flex items-center justify-between text-white pointer-events-none">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/20 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                      <span className="text-amber-200 font-semibold">{currentPhoto.perspectiveTag}</span>
                      <span className="text-stone-400">·</span>
                      <span className="text-stone-300 font-mono text-[11px]">{currentPhotoIdx + 1} of {totalPhotos}</span>
                    </div>

                    <div className="flex items-center gap-2 pointer-events-auto">
                      {/* Real vs AI Verification Badge */}
                      <span
                        className={`text-[10px] font-semibold px-2 py-1 rounded-md border backdrop-blur-md ${
                          currentPhoto.isAiGenerated
                            ? 'bg-purple-900/80 text-purple-200 border-purple-400/40'
                            : 'bg-emerald-900/80 text-emerald-200 border-emerald-400/40'
                        }`}
                      >
                        {currentPhoto.isAiGenerated ? 'AI Visual Synthesis' : 'Archival Photograph'}
                      </span>

                      {/* Play / Pause Toggle */}
                      <button
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                        className="p-2 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-colors backdrop-blur-md cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      </button>

                      {/* Fullscreen Lightbox Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsLightboxOpen(true);
                        }}
                        aria-label="Enlarge view in lightbox"
                        className="p-2 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-colors backdrop-blur-md cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Left / Right Carousel Arrows */}
                  <button
                    onClick={handlePrevPhoto}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all backdrop-blur-xs cursor-pointer shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleNextPhoto}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all backdrop-blur-xs cursor-pointer shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Bottom Caption Overlay */}
                  <div className="absolute bottom-0 inset-x-0 z-30 p-4 sm:p-5 text-white pointer-events-none space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                      <h4 className="font-serif font-bold text-base sm:text-lg text-white drop-shadow">
                        {currentPhoto.title}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-200 leading-relaxed drop-shadow max-w-3xl">
                      {currentPhoto.caption}
                    </p>

                    <div className="pt-2 flex items-center justify-between pointer-events-auto">
                      {/* Indicator Dots */}
                      <div className="flex items-center gap-1.5">
                        {destination.photos.map((_, dotIdx) => (
                          <button
                            key={dotIdx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentPhotoIdx(dotIdx);
                            }}
                            aria-label={`Go to slide ${dotIdx + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                              dotIdx === currentPhotoIdx
                                ? 'w-6 bg-amber-400'
                                : 'w-2 bg-white/40 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="text-[11px] text-stone-300 font-mono">
                        Source: {currentPhoto.source}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Filmstrip Thumbnail Strip (Click to Jump) */}
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 pt-1">
                  {destination.photos.map((photo, tIdx) => {
                    const isSelected = tIdx === currentPhotoIdx;
                    return (
                      <button
                        key={tIdx}
                        onClick={() => setCurrentPhotoIdx(tIdx)}
                        className={`relative rounded-lg overflow-hidden aspect-[16/11] bg-stone-900 border-2 transition-all cursor-pointer group ${
                          isSelected
                            ? 'border-amber-600 ring-2 ring-amber-400/50 shadow-md scale-102'
                            : 'border-stone-200/80 opacity-70 hover:opacity-100 hover:border-stone-400'
                        }`}
                      >
                        <img
                          src={photo.url}
                          alt=""
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white font-medium truncate px-1 py-0.5 text-center">
                          {photo.perspectiveTag}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Summary Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-800 text-xs font-semibold uppercase tracking-wider">
                    <BookOpen className="w-4 h-4 text-amber-700" />
                    <span>Historical Era</span>
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {destination.historicalBackground.slice(0, 150)}...
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-800 text-xs font-semibold uppercase tracking-wider">
                    <Landmark className="w-4 h-4 text-amber-700" />
                    <span>Architectural Style</span>
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {destination.architecturalSignificance.slice(0, 150)}...
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-800 text-xs font-semibold uppercase tracking-wider">
                    <Calendar className="w-4 h-4 text-amber-700" />
                    <span>Best Time to Visit</span>
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {destination.bestTimeToVisit}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HISTORICAL BACKGROUND & LORE */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-amber-800 font-cinzel font-bold text-lg">
                  <BookOpen className="w-5 h-5 text-amber-700" />
                  <h3>Imperial Narrative & Historical Origins</h3>
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  {destination.historicalBackground}
                </p>
              </div>

              {destination.unescoStatus && (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-bold text-emerald-950 text-sm">
                      UNESCO World Heritage Distinction
                    </h4>
                    <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                      {destination.unescoStatus}. Recognized globally for outstanding universal value to humanity, preserving authentic civilizational heritage.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ARCHITECTURAL MARVEL & ENGINEERING */}
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-amber-800 font-cinzel font-bold text-lg">
                  <Landmark className="w-5 h-5 text-amber-700" />
                  <h3>Architectural Marvel & Design Symmetry</h3>
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  {destination.architecturalSignificance}
                </p>
              </div>

              {/* Photo spotlight of architectural elements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.photos.slice(1, 3).map((photo, i) => (
                  <div key={i} className="rounded-xl overflow-hidden border border-stone-200 bg-white shadow-2xs">
                    <div className="aspect-[16/10] bg-stone-900">
                      <img src={photo.url} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3">
                      <div className="text-xs font-bold text-amber-900">{photo.perspectiveTag}</div>
                      <div className="text-xs text-stone-600 mt-1">{photo.caption}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CULTURE, TRADITIONS & DRESS CODE */}
          {activeTab === 'culture' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-amber-800 font-cinzel font-bold text-lg">
                  <Sparkles className="w-5 h-5 text-amber-700" />
                  <h3>Living Spiritual & Cultural Significance</h3>
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  {destination.culturalImportance}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-amber-800 font-cinzel font-bold text-lg">
                  <Compass className="w-5 h-5 text-amber-700" />
                  <h3>Local Traditions, Food & Etiquette</h3>
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  {destination.localTraditions}
                </p>
              </div>
            </div>
          )}

          {/* TAB 5: NEARBY ATTRACTIONS */}
          {activeTab === 'nearby' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-cinzel font-bold text-lg text-stone-900">
                  Attractions Near {destination.name}
                </h3>
                <span className="text-xs text-stone-500">
                  Ideal for extended itinerary planning
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.nearbyAttractions.map((attr, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs hover:border-amber-300 transition-colors space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif font-bold text-base text-stone-900">{attr.name}</h4>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        {attr.distance}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {attr.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: DIRECTIONS & SMART ROUTE CALCULATOR */}
          {activeTab === 'directions' && (
            <div className="space-y-6">
              {/* Google Maps Directions Launch Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-900 via-stone-900 to-stone-900 text-white shadow-lg space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold">
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Google Maps Turn-by-Turn Navigation</span>
                    </div>
                    <h3 className="font-cinzel font-bold text-xl sm:text-2xl text-amber-100">
                      Navigate to {destination.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-300">
                      Exact GPS Coordinates: {destination.geoCoordinates.lat}° N, {destination.geoCoordinates.lng}° E
                    </p>
                  </div>

                  <button
                    onClick={() => openGoogleMapsDirections()}
                    className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer shrink-0"
                  >
                    <span>OPEN IN GOOGLE MAPS</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>

                {/* Custom Starting Location Input */}
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-amber-200 block">
                    Choose Your Starting Location (Optional):
                  </label>
                  
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      placeholder="e.g. New Delhi, Mumbai, Bengaluru, Hyderabad, Chennai..."
                      value={customOrigin}
                      onChange={(e) => setCustomOrigin(e.target.value)}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />

                    <button
                      onClick={handleUseCurrentLocation}
                      disabled={isLocating}
                      className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-stone-200 text-xs font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
                    >
                      <MapPin className="w-4 h-4 text-amber-400" />
                      <span>{isLocating ? 'Locating...' : 'Use My GPS'}</span>
                    </button>

                    <button
                      onClick={() => openGoogleMapsDirections(customOrigin)}
                      className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <span>GET ROUTE</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {geoError && (
                    <div className="text-xs text-amber-300 flex items-center gap-1.5 pt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{geoError}</span>
                    </div>
                  )}

                  {/* Preset Quick Start Hubs */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-1 text-xs text-stone-400">
                    <span>Popular Starting Cities:</span>
                    {['New Delhi', 'Mumbai', 'Bengaluru', 'Kolkata', 'Chennai', 'Hyderabad'].map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setCustomOrigin(city);
                          openGoogleMapsDirections(city);
                        }}
                        className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Transit & Connectivity Dossier */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                    <Plane className="w-4 h-4 text-sky-600" />
                    <span>Nearest Airport</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {destination.transport.nearestAirport}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                    <Train className="w-4 h-4 text-emerald-600" />
                    <span>Nearest Railway Station</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {destination.transport.nearestRailway}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                    <Car className="w-4 h-4 text-amber-600" />
                    <span>Road Connectivity</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {destination.transport.roadConnectivity}
                  </p>
                </div>
              </div>

              {/* Travel Tips & Climate */}
              <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-stone-900 font-bold text-base">
                  <Clock className="w-4 h-4 text-amber-700" />
                  <span>Important Visitor Tips & Etiquette</span>
                </div>
                <ul className="space-y-2">
                  {destination.travelTips.map((tip, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-stone-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-2" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* FOOTER: Quick State Jump & Directions CTA                                 */}
        {/* ========================================================================= */}
        <div className="p-4 border-t border-stone-200 bg-stone-100 flex items-center justify-between gap-4">
          <div className="text-xs text-stone-500 hidden sm:block">
            Bharat Darshan Heritage Archive · {destination.name}, {destination.stateName}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-stone-700 hover:text-stone-900 text-xs font-medium cursor-pointer"
            >
              Close
            </button>

            <button
              onClick={() => openGoogleMapsDirections()}
              className="px-5 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>GET DIRECTIONS</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FULL-SCREEN LIGHTBOX MODAL WITH ZOOM & KEYBOARD NAV                       */}
      {/* ========================================================================= */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-60 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 animate-in fade-in duration-150"
          onClick={() => {
            setIsLightboxOpen(false);
            setLightboxZoom(1);
          }}
        >
          {/* Top Bar */}
          <div
            className="w-full flex items-center justify-between text-white py-2 px-2 max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-serif font-bold text-base text-amber-200">{currentPhoto.title}</h3>
              <p className="text-xs text-stone-400 font-mono">
                {currentPhotoIdx + 1} of {totalPhotos} · {currentPhoto.perspectiveTag}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setLightboxZoom((prev) => (prev === 1 ? 1.5 : 1))}
                className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors cursor-pointer"
              >
                {lightboxZoom === 1 ? 'Zoom 1.5x' : 'Reset Zoom'}
              </button>

              <button
                onClick={() => {
                  setIsLightboxOpen(false);
                  setLightboxZoom(1);
                }}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Central Image View */}
          <div
            className="relative flex-1 flex items-center justify-center overflow-hidden max-w-6xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentPhoto.url}
              alt={currentPhoto.title}
              style={{ transform: `scale(${lightboxZoom})` }}
              className="max-h-[75vh] max-w-full object-contain transition-transform duration-300 rounded-lg shadow-2xl"
            />

            {/* Prev / Next Lightbox Controls */}
            <button
              onClick={handlePrevPhoto}
              aria-label="Previous photo"
              className="absolute left-2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNextPhoto}
              aria-label="Next photo"
              className="absolute right-2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Lightbox Caption */}
          <div
            className="w-full max-w-3xl text-center text-white py-3 space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-stone-200">{currentPhoto.caption}</p>
            <p className="text-[11px] text-amber-300/80 font-mono">
              Source: {currentPhoto.source} · {currentPhoto.isAiGenerated ? 'AI Visual Synthesis' : 'Archival Lens'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
