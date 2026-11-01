import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryItem, StateData } from '../types/culture';
import { getStateById } from '../data/indiaData';
import { Camera, X, MapPin, ZoomIn } from 'lucide-react';

interface ImageGalleryProps {
  onSelectState: (state: StateData) => void;
}

const CATEGORIES = [
  'All Showcase',
  'Monuments',
  'Spiritual',
  'Festivals',
  'Dance & Music',
  'Cuisine',
  'Textiles & Art'
];

export const ImageGallery: React.FC<ImageGalleryProps> = ({ onSelectState }) => {
  const [selectedCategory, setSelectedCategory] = useState('All Showcase');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = React.useMemo(() => {
    if (selectedCategory === 'All Showcase') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="image-gallery" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
          <Camera className="w-4 h-4 text-amber-600" />
          <span>Visual Odyssey</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-stone-900 tracking-wide mb-3">
          INDIAN HERITAGE IMAGE ARCHIVE
        </h2>
        <p className="font-serif italic text-stone-600 text-sm sm:text-base">
          Capturing the architectural majesty, sacred fires, living traditions, and vibrant textile artistry of Bharat.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-amber-700 text-white font-semibold shadow-xs'
                  : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="group relative bg-stone-950 rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Scrim Overlay for Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

            {/* Hover zoom icon */}
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />
            </div>

            {/* Content Info */}
            <div className="absolute bottom-0 inset-x-0 p-5 text-white space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                <span>{item.category}</span>
                <span>·</span>
                <span>{item.stateName}</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-stone-300 line-clamp-1 font-sans">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-[#FAF7F2] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-stone-200 relative text-stone-900">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-stone-950 overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                  {activeItem.category} · {activeItem.stateName}
                </span>

                <button
                  onClick={() => {
                    const st = getStateById(activeItem.stateId);
                    if (st) {
                      setActiveItem(null);
                      onSelectState(st);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-900 hover:underline cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Explore {activeItem.stateName} Culture</span>
                </button>
              </div>

              <h3 className="font-cinzel text-2xl font-bold text-stone-900">
                {activeItem.title}
              </h3>

              <p className="text-sm text-stone-700 leading-relaxed font-sans">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
