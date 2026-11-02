import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Sparkles, MapPin, Utensils, Music, Landmark, Shirt } from 'lucide-react';
import { searchCulturalEntities, SearchResult, getStateById } from '../data/indiaData';
import { StateData } from '../types/culture';

// Verified high-resolution cultural asset paths for iconic Indian heritage entities
export const CULTURAL_ASSET_MAP: Record<string, string> = {
  // Local high-fidelity generated cultural assets
  pongal: '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg',
  'sweet pongal': '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg',
  'sakkarai pongal': '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg',
  'taj mahal': '/src/assets/images/hero_taj_mahal_1793516991379.jpg',
  hampi: '/src/assets/images/hero_hampi_ruins_1793516992820.jpg',
  'mysore palace': '/src/assets/images/hero_mysore_palace_1793516993512.jpg',
  'varanasi ghats': '/src/assets/images/hero_varanasi_ghats_1793516993529.jpg',
  varanasi: '/src/assets/images/hero_varanasi_ghats_1793516993529.jpg',
  'konark sun temple': '/src/assets/images/konark_wheel_1793626268686.jpg',
  konark: '/src/assets/images/konark_wheel_1793626268686.jpg',
  'konark wheel': '/src/assets/images/konark_wheel_1793626268686.jpg',
  'dal lake': '/src/assets/images/jk_dal_lake_1793626392673.jpg',
  shikara: '/src/assets/images/jk_dal_lake_1793626392673.jpg',
  srinagar: '/src/assets/images/jk_dal_lake_1793626392673.jpg',
  'martand sun temple': '/src/assets/images/jk_martand_temple_1793626406516.jpg',
  martand: '/src/assets/images/jk_martand_temple_1793626406516.jpg',
  pheran: '/src/assets/images/jk_cultural_ethos_1793626420860.jpg',
  kahwa: '/src/assets/images/jk_cultural_ethos_1793626420860.jpg',
  gulmarg: '/src/assets/images/jk_topography_gulmarg_1793626435178.jpg',
  'betaab valley': '/src/assets/images/jk_topography_gulmarg_1793626435178.jpg',
  pahalgam: '/src/assets/images/jk_topography_gulmarg_1793626435178.jpg',
  'jagannath temple': '/src/assets/images/jagannath_temple_puri_1793524052727.jpg',
  jagannath: '/src/assets/images/jagannath_temple_puri_1793524052727.jpg',
  puri: '/src/assets/images/jagannath_temple_puri_1793524052727.jpg',
  'golden temple': '/src/assets/images/golden_temple_amritsar_1793524053424.jpg',
  harmandir: '/src/assets/images/golden_temple_amritsar_1793524053424.jpg',
  amritsar: '/src/assets/images/golden_temple_amritsar_1793524053424.jpg',
  brihadeeswarar: '/src/assets/images/brihadeeswarar_thanjavur_1793524055252.jpg',
  thanjavur: '/src/assets/images/brihadeeswarar_thanjavur_1793524055252.jpg',
  'red fort': '/src/assets/images/red_fort_delhi_1793524053298.jpg',
  'lal qila': '/src/assets/images/red_fort_delhi_1793524053298.jpg',
  'rani ki vav': '/src/assets/images/rani_ki_vav_stepwell_gujarat_1793625331241.jpg',
  stepwell: '/src/assets/images/rani_ki_vav_stepwell_gujarat_1793625331241.jpg',
  patan: '/src/assets/images/rani_ki_vav_stepwell_gujarat_1793625331241.jpg',
  modhera: '/src/assets/images/sun_temple_modhera_gujarat_1793625345947.jpg',
  'sun temple modhera': '/src/assets/images/sun_temple_modhera_gujarat_1793625345947.jpg',
  'rann of kutch': '/src/assets/images/rann_kutch_white_salt_desert_1793625359385.jpg',
  kutch: '/src/assets/images/rann_kutch_white_salt_desert_1793625359385.jpg',
  kediyu: '/src/assets/images/mens_attire_gujarat_kediyu_1793625374129.jpg',
  chorno: '/src/assets/images/mens_attire_gujarat_kediyu_1793625374129.jpg',
  dhokla: '/src/assets/images/gujarati_thali_dhokla_khandvi_1793625388834.jpg',
  khandvi: '/src/assets/images/gujarati_thali_dhokla_khandvi_1793625388834.jpg',
  'gujarati thali': '/src/assets/images/gujarati_thali_dhokla_khandvi_1793625388834.jpg',
  thepla: '/src/assets/images/gujarati_thali_dhokla_khandvi_1793625388834.jpg',
  undhiyu: '/src/assets/images/gujarati_thali_dhokla_khandvi_1793625388834.jpg',

  // Curated high-resolution thematic cultural assets
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
  'dal baati': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
  dosa: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
  idli: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
  chaat: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80',
  mithai: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1000&q=80',
  kathakali: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
  bharatanatyam: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1000&q=80',
  garba: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1000&q=80',
  meenakshi: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80',
  'mysore silk': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
  kanjeevaram: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
  phulkari: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80',
  backwaters: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80',
  fort: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
};

/**
 * Intelligent image mapping logic for search results.
 * Guarantees that specific cultural searches (such as 'Pongal', 'Taj Mahal', 'Hampi', etc.)
 * resolve directly to verified, high-resolution cultural assets rather than generic placeholders.
 */
export function getSearchResultImage(item: SearchResult): string | undefined {
  const titleLower = item.title.toLowerCase();
  const subtitleLower = item.subtitle.toLowerCase();
  const text = `${titleLower} ${subtitleLower}`;

  // 1. Direct high-priority check for Pongal (both harvest festival and sweet rice cuisine)
  if (text.includes('pongal')) {
    return CULTURAL_ASSET_MAP['pongal'];
  }

  // 2. Check for other local high-resolution generated heritage landmarks
  if (text.includes('modhera') || (text.includes('sun temple') && (text.includes('gujarat') || item.stateId === 'GJ'))) {
    return CULTURAL_ASSET_MAP['modhera'];
  }
  if (text.includes('rani ki vav') || (text.includes('stepwell') && (text.includes('gujarat') || text.includes('patan') || item.stateId === 'GJ'))) {
    return CULTURAL_ASSET_MAP['rani ki vav'];
  }
  if (text.includes('taj mahal') || (text.includes('agra') && item.category === 'Heritage Place')) {
    return CULTURAL_ASSET_MAP['taj mahal'];
  }
  if (text.includes('hampi') || text.includes('vijayanagara')) {
    return CULTURAL_ASSET_MAP['hampi'];
  }
  if (text.includes('mysore palace') || text.includes('amba vilas')) {
    return CULTURAL_ASSET_MAP['mysore palace'];
  }
  if (text.includes('varanasi') || text.includes('ghat') || text.includes('kashi')) {
    return CULTURAL_ASSET_MAP['varanasi'];
  }
  if (text.includes('martand') || (text.includes('sun temple') && (item.stateId === 'JK' || text.includes('kashmir')))) {
    return CULTURAL_ASSET_MAP['martand sun temple'];
  }
  if (text.includes('dal lake') || text.includes('shikara') || (text.includes('srinagar') && item.stateId === 'JK')) {
    return CULTURAL_ASSET_MAP['dal lake'];
  }
  if (text.includes('pheran') || text.includes('kahwa')) {
    return CULTURAL_ASSET_MAP['pheran'];
  }
  if (text.includes('gulmarg') || text.includes('pahalgam') || text.includes('betaab')) {
    return CULTURAL_ASSET_MAP['gulmarg'];
  }
  if (text.includes('konark') || text.includes('sun temple')) {
    return CULTURAL_ASSET_MAP['konark'];
  }
  if (text.includes('jagannath') || text.includes('puri')) {
    return CULTURAL_ASSET_MAP['jagannath'];
  }

  // 3. Keyword check against cultural asset registry
  for (const [key, assetPath] of Object.entries(CULTURAL_ASSET_MAP)) {
    if (text.includes(key)) {
      return assetPath;
    }
  }

  // 4. Return direct item.image if valid and non-empty
  if (item.image && item.image.trim().length > 0) {
    return item.image;
  }

  return undefined;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (state: StateData, tabTarget?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [failedImageKeys, setFailedImageKeys] = useState<Set<string>>(new Set());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults([]);
      setFailedImageKeys(new Set());
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length >= 2) {
      const found = searchCulturalEntities(query);
      setResults(found);
    } else {
      setResults([]);
    }
  }, [query]);

  // Handle hotkey ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.key === '/' || (e.metaKey && e.key === 'k')) && !isOpen) {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const popularSearches = [
    'Pongal', 'Hampi', 'Brihadeeswarar', 'Kathakali', 'Mysore Silk', 'Litti Chokha', 
    'Garba', 'Bhogali Bihu', 'Konark', 'Phulkari', 'Biryani'
  ];

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'State / UT': return <MapPin className="w-4 h-4 text-amber-700" />;
      case 'Heritage Place': return <Landmark className="w-4 h-4 text-emerald-700" />;
      case 'Cuisine': return <Utensils className="w-4 h-4 text-orange-700" />;
      case 'Festival': return <Sparkles className="w-4 h-4 text-amber-600" />;
      case 'Dance & Music': return <Music className="w-4 h-4 text-purple-700" />;
      case 'Textile & Art': return <Shirt className="w-4 h-4 text-indigo-700" />;
      default: return <Sparkles className="w-4 h-4 text-amber-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24 animate-in fade-in duration-150">
      <div 
        className="bg-[#FAF7F2] w-full max-w-2xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col text-stone-900"
        role="dialog"
      >
        {/* Search Bar Input */}
        <div className="p-4 sm:p-5 border-b border-stone-200 bg-white flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-700 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search any Indian temple, dish, dance, textile, festival or state..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-base sm:text-lg bg-transparent text-stone-900 placeholder-stone-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-stone-400 hover:text-stone-600 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-stone-500 hover:text-stone-800 rounded text-xs font-mono border border-stone-200 px-2 py-1"
          >
            ESC
          </button>
        </div>

        {/* Results / Suggestions Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 space-y-4">
          {query.trim().length >= 2 ? (
            results.length > 0 ? (
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 px-1 mb-2">
                  Found {results.length} Cultural Results
                </div>
                {results.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      const st = getStateById(item.stateId);
                      if (st) {
                        onClose();
                        onSelectResult(st, item.tabTarget);
                      }
                    }}
                    className="w-full text-left p-3.5 rounded-xl bg-white hover:bg-amber-50/70 border border-stone-200 hover:border-amber-300 transition-all flex items-center justify-between gap-3 group cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {(() => {
                        const itemImage = getSearchResultImage(item);
                        const multiImages = (item.images && item.images.length > 1) 
                          ? item.images 
                          : (itemImage ? [itemImage] : []);
                        const imageKey = `${item.title}-${item.stateId}`;
                        const isFailed = failedImageKeys.has(imageKey);

                        if (multiImages.length > 0 && !isFailed) {
                          return (
                            <div className="relative w-14 h-12 rounded-lg overflow-hidden shrink-0 border border-stone-200 bg-stone-900 shadow-2xs group-hover:border-amber-400 transition-colors">
                              <img
                                src={itemImage || multiImages[0]}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                onError={() => {
                                  setFailedImageKeys((prev) => new Set(prev).add(imageKey));
                                }}
                              />
                              {multiImages.length > 1 && (
                                <span className="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-black/80 text-[8px] font-mono text-amber-300 font-bold">
                                  {multiImages.length}📷
                                </span>
                              )}
                            </div>
                          );
                        }

                        return (
                          <div className="p-2.5 rounded-lg bg-stone-100 group-hover:bg-amber-100/70 text-amber-900 shrink-0 border border-stone-200/80 transition-colors">
                            {getCategoryIcon(item.category)}
                          </div>
                        );
                      })()}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-serif font-bold text-sm sm:text-base text-stone-900 group-hover:text-amber-900 transition-colors truncate">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 shrink-0">
                            {item.category}
                          </span>
                          {item.images && item.images.length > 1 && (
                            <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/70 px-1.5 py-0.2 rounded hidden sm:inline-block">
                              {item.images.length} Cinematic Views
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Multi-Photo Thumbnail Preview for searched place or state */}
                    {item.images && item.images.length > 1 && (
                      <div className="hidden md:flex items-center gap-1 shrink-0">
                        {item.images.slice(1, 4).map((imgUrl, i) => (
                          <div key={i} className="w-8 h-8 rounded-md overflow-hidden border border-stone-200/80 bg-stone-100 shadow-2xs">
                            <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    )}

                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-amber-800 transition-colors shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-stone-500 text-sm">
                No cultural records found for "<strong className="text-stone-800">{query}</strong>".
                <div className="mt-2 text-xs">
                  Try searching for iconic terms like <em>Kathak</em>, <em>Saree</em>, <em>Biryani</em>, or <em>Puri</em>.
                </div>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Popular Heritage Inquiries:
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 text-xs font-medium text-stone-700 bg-white hover:bg-amber-50 hover:text-amber-900 hover:border-amber-300 rounded-lg border border-stone-200 shadow-2xs transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-stone-200 text-xs text-stone-500 leading-relaxed">
                Tip: You can search across all 28 states and 8 UTs for ancient temples, regional foods, textile weaves, classical dances, and harvest festivals.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
