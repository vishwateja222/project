import React, { useState, useEffect, useRef } from 'react';
import { HeritagePlace, StateData } from '../types/culture';
import { getPlaceMultiGallery, PlaceGalleryPhoto } from '../data/placeGalleries';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize2, 
  Film, 
  Sparkles,
  Camera
} from 'lucide-react';

interface CinematicPlaceViewerProps {
  place: HeritagePlace;
  state: StateData;
  onOpenLightbox?: (photo: { url: string; title: string; subtitle: string; description: string; category: string }) => void;
}

export const CinematicPlaceViewer: React.FC<CinematicPlaceViewerProps> = ({
  place,
  state,
  onOpenLightbox
}) => {
  const photos = getPlaceMultiGallery(place, state);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalPhotos = photos.length;
  const currentPhoto: PlaceGalleryPhoto = photos[currentIndex] || photos[0];

  // Auto-play slideshow every 4.2 seconds unless paused or hovered
  useEffect(() => {
    if (isPlaying && !isHovered && totalPhotos > 1) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % totalPhotos);
      }, 4200);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isHovered, totalPhotos]);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % totalPhotos);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const handlePhotoClick = () => {
    if (onOpenLightbox) {
      onOpenLightbox({
        url: currentPhoto.url,
        title: `${place.name} — ${currentPhoto.tag}`,
        subtitle: `${place.location}, ${state.name} · ${place.architecturalStyle}`,
        description: currentPhoto.caption,
        category: place.isUnesco ? 'UNESCO World Heritage' : place.type
      });
    }
  };

  return (
    <div 
      className="space-y-2 select-none group/viewer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Cinematic Viewport */}
      <div 
        onClick={handlePhotoClick}
        className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden bg-stone-950 shadow-md cursor-pointer border border-stone-200/80 group/frame"
      >
        {/* Render photos with crossfade and Ken-Burns cinematic scale */}
        {photos.map((photo, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={photo.url}
                alt={`${place.name} - ${photo.tag}`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-center transform transition-transform duration-4000 ease-out ${
                  isActive ? 'scale-106' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Ambient Dark Gradient Scrim for Legibility */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/25 to-black/30 pointer-events-none" />

        {/* Top Floating Badge Bar */}
        <div className="absolute top-3 inset-x-3 z-30 flex items-center justify-between text-white pointer-events-none">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-950/75 backdrop-blur-md border border-white/15 text-[11px] font-medium tracking-wide">
            <Film className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="text-amber-200 font-semibold">{currentPhoto.tag}</span>
            <span className="text-stone-400">·</span>
            <span className="text-stone-300 font-mono text-[10px]">{currentIndex + 1} of {totalPhotos}</span>
          </div>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {/* Play/Pause Toggle */}
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              className="p-1.5 rounded-full bg-stone-950/75 hover:bg-black/90 text-stone-200 hover:text-white border border-white/20 transition-colors backdrop-blur-md cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>

            {/* Expand / Lightbox Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePhotoClick();
              }}
              aria-label="Enlarge view"
              className="p-1.5 rounded-full bg-stone-950/75 hover:bg-black/90 text-stone-200 hover:text-white border border-white/20 transition-colors backdrop-blur-md cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Nav Left / Right Arrows (Appear on Hover) */}
        <button
          onClick={handlePrev}
          aria-label="Previous view"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/25 transition-all opacity-80 sm:opacity-0 group-hover/viewer:opacity-100 backdrop-blur-xs cursor-pointer shadow-md"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next view"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/25 transition-all opacity-80 sm:opacity-0 group-hover/viewer:opacity-100 backdrop-blur-xs cursor-pointer shadow-md"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Caption & Subtitle Scrim */}
        <div className="absolute bottom-0 inset-x-0 z-30 p-3 sm:p-4 text-white pointer-events-none space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Perspective {currentIndex + 1}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-stone-100 font-sans leading-snug line-clamp-2 drop-shadow">
            {currentPhoto.caption}
          </p>

          {/* Interactive Slide Progress Indicators */}
          <div className="pt-2 flex items-center justify-between pointer-events-auto">
            <div className="flex items-center gap-1.5">
              {photos.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(dotIdx);
                  }}
                  aria-label={`Go to photo ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    dotIdx === currentIndex
                      ? 'w-6 bg-amber-400'
                      : 'w-2 bg-white/40 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            <span className="text-[10px] text-stone-300 flex items-center gap-1">
              <Camera className="w-3 h-3 text-amber-400" />
              <span>Click to enlarge photo</span>
            </span>
          </div>
        </div>
      </div>

      {/* Mini Thumbnail Filmstrip */}
      <div className="grid grid-cols-4 gap-2 pt-1">
        {photos.map((photo, tIdx) => {
          const isSelected = tIdx === currentIndex;
          return (
            <button
              key={tIdx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(tIdx);
              }}
              className={`relative rounded-md overflow-hidden aspect-[16/10] bg-stone-900 border transition-all cursor-pointer group/thumb ${
                isSelected 
                  ? 'border-amber-500 ring-2 ring-amber-400/40 shadow-xs' 
                  : 'border-stone-200/60 opacity-60 hover:opacity-100 hover:border-stone-400'
              }`}
            >
              <img
                src={photo.url}
                alt={photo.tag}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover/thumb:bg-transparent" />
              <div className="absolute bottom-1 inset-x-1 text-[9px] font-medium text-white truncate text-center bg-black/60 rounded px-1 backdrop-blur-xs">
                {photo.tag}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
