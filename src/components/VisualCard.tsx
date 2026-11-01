import React, { useState } from 'react';
import { Sparkles, MapPin, Camera } from 'lucide-react';

interface VisualCardProps {
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  category?: string;
  className?: string;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'wide';
  badge?: string;
  onClick?: () => void;
}

export const VisualCard: React.FC<VisualCardProps> = ({
  src,
  alt,
  title,
  subtitle,
  category,
  className = '',
  aspectRatio = 'video',
  badge,
  onClick,
}) => {
  const [imageError, setImageError] = useState(!src);

  const aspectClass = 
    aspectRatio === 'video' ? 'aspect-[16/10]' :
    aspectRatio === 'square' ? 'aspect-square' :
    aspectRatio === 'portrait' ? 'aspect-[3/4]' :
    'aspect-[21/9]';

  return (
    <div
      onClick={onClick}
      className={`relative group rounded-xl overflow-hidden bg-stone-900 border border-stone-200/60 shadow-2xs transition-all duration-300 ${aspectClass} ${
        onClick ? 'cursor-pointer hover:shadow-lg hover:border-amber-400' : ''
      } ${className}`}
    >
      {!imageError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      ) : (
        /* Resilient Zero-Broken-Image Cultural Fallback with Motif */
        <div className="w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-stone-900 via-amber-950/80 to-stone-900 text-amber-100">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 px-2 py-0.5 rounded bg-black/40 border border-amber-500/30">
              {category || 'Cultural Showcase'}
            </span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>

          <div className="space-y-1">
            <h4 className="font-serif font-bold text-sm sm:text-base text-white line-clamp-1">
              {title || alt}
            </h4>
            {subtitle && (
              <p className="text-xs text-amber-200/80 line-clamp-1 font-sans">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Dark Gradient Scrim Overlay for Readability */}
      {!imageError && (
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
      )}

      {/* Optional Badge */}
      {badge && (
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-stone-900/80 backdrop-blur-md text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase tracking-wider">
          {badge}
        </div>
      )}

      {/* Text Info Overlay on Bottom */}
      {!imageError && (title || subtitle) && (
        <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 text-white z-10 space-y-0.5">
          {category && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300 block">
              {category}
            </span>
          )}
          {title && (
            <h4 className="font-serif font-bold text-sm sm:text-base text-white group-hover:text-amber-200 transition-colors line-clamp-1">
              {title}
            </h4>
          )}
          {subtitle && (
            <p className="text-xs text-stone-300 line-clamp-1 font-sans">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
