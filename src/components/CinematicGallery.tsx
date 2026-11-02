import React, { useState, useEffect, useRef } from 'react';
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

export interface CinematicPhotoItem {
  url: string;
  title: string;
  subtitle?: string;
  tag?: string;
  description?: string;
  category?: string;
}

interface CinematicGalleryProps {
  title?: string;
  subtitle?: string;
  photos: CinematicPhotoItem[];
  aspectRatio?: 'video' | 'portrait' | 'square';
  badge?: string;
  autoAdvanceInterval?: number;
  className?: string;
  onPhotoClick?: (photo: CinematicPhotoItem, index: number) => void;
}

export const CinematicGallery: React.FC<CinematicGalleryProps> = ({
  title,
  subtitle,
  photos,
  aspectRatio = 'video',
  badge = 'Cinematic Archive',
  autoAdvanceInterval = 4200,
  className = '',
  onPhotoClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalPhotos = photos.length;
  const currentPhoto = photos[currentIndex] || photos[0];

  // Auto-advance slideshow with Ken-Burns slow transitions
  useEffect(() => {
    if (isPlaying && !isHovered && totalPhotos > 1) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % totalPhotos);
      }, autoAdvanceInterval);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isHovered, totalPhotos, autoAdvanceInterval]);

  // Reset index if photos change
  useEffect(() => {
    setCurrentIndex(0);
  }, [photos]);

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

  const handleClick = () => {
    if (onPhotoClick && currentPhoto) {
      onPhotoClick(currentPhoto, currentIndex);
    }
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case 'portrait':
        return 'aspect-[3/4] sm:aspect-[4/5]';
      case 'square':
        return 'aspect-square';
      case 'video':
      default:
        return 'aspect-[16/10] sm:aspect-[16/9]';
    }
  };

  if (!photos || photos.length === 0) return null;

  return (
    <div 
      className={`space-y-2 select-none group/gallery ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Optional Heading Above Gallery */}
      {title && (
        <div className="flex items-center justify-between gap-2 px-1">
          <div>
            <h4 className="font-serif font-bold text-sm text-stone-900 line-clamp-1">{title}</h4>
            {subtitle && <p className="text-xs text-stone-500 line-clamp-1">{subtitle}</p>}
          </div>
          <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            {totalPhotos} Perspectives
          </span>
        </div>
      )}

      {/* Main Viewport with Ken-Burns pan/zoom effect */}
      <div 
        onClick={handleClick}
        className={`relative w-full ${getAspectClass()} rounded-xl overflow-hidden bg-stone-950 shadow-md cursor-pointer border border-stone-200/80 group/frame`}
      >
        {/* Photos with crossfade and subtle Ken Burns zoom */}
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
                alt={photo.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-center transform transition-transform duration-4000 ease-out ${
                  isActive ? 'scale-106' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Deep Translucent Scrim for Text Legibility */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/25 to-black/30 pointer-events-none" />

        {/* Top Header Floating Controls */}
        <div className="absolute top-2.5 inset-x-2.5 z-30 flex items-center justify-between text-white pointer-events-none">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-950/75 backdrop-blur-md border border-white/15 text-[11px] font-medium tracking-wide">
            <Film className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="text-amber-200 font-semibold">{currentPhoto.tag || badge}</span>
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
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
            </button>

            {/* Expand / Lightbox Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
              aria-label="Enlarge view"
              className="p-1.5 rounded-full bg-stone-950/75 hover:bg-black/90 text-stone-200 hover:text-white border border-white/20 transition-colors backdrop-blur-md cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Prev / Next Arrows */}
        <button
          onClick={handlePrev}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/25 transition-all opacity-80 sm:opacity-0 group-hover/gallery:opacity-100 backdrop-blur-xs cursor-pointer shadow-md"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next image"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/25 transition-all opacity-80 sm:opacity-0 group-hover/gallery:opacity-100 backdrop-blur-xs cursor-pointer shadow-md"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-0 inset-x-0 z-30 p-3 text-white pointer-events-none space-y-1">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <h5 className="font-serif font-bold text-sm text-white drop-shadow line-clamp-1">
              {currentPhoto.title}
            </h5>
          </div>

          {currentPhoto.subtitle && (
            <p className="text-[11px] text-amber-200/90 font-serif italic line-clamp-1 drop-shadow">
              {currentPhoto.subtitle}
            </p>
          )}

          {currentPhoto.description && (
            <p className="text-xs text-stone-200 font-sans leading-snug line-clamp-2 drop-shadow">
              {currentPhoto.description}
            </p>
          )}

          {/* Dots Indicator & Click to Enlarge Note */}
          <div className="pt-1.5 flex items-center justify-between pointer-events-auto">
            <div className="flex items-center gap-1.5">
              {photos.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(dotIdx);
                  }}
                  aria-label={`Go to image ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    dotIdx === currentIndex
                      ? 'w-5 bg-amber-400'
                      : 'w-1.5 bg-white/40 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            <span className="text-[10px] text-stone-300 flex items-center gap-1">
              <Camera className="w-3 h-3 text-amber-400" />
              <span>Click to view angle</span>
            </span>
          </div>
        </div>
      </div>

      {/* Mini Interactive Thumbnail Filmstrip */}
      {photos.length > 1 && (
        <div className="grid grid-cols-4 gap-1.5 pt-0.5">
          {photos.slice(0, 4).map((photo, tIdx) => {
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
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover/thumb:bg-transparent" />
                <div className="absolute bottom-0.5 inset-x-0.5 text-[8.5px] font-medium text-white truncate text-center bg-black/60 rounded px-0.5 backdrop-blur-xs">
                  {photo.tag || `${tIdx + 1}`}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
