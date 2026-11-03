import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  MapPin,
  Calendar,
  Landmark,
  Search,
  Sparkles,
  Layers,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Shirt,
  Utensils,
  Music,
  Compass,
  CheckCircle2,
  Bookmark,
  Scale,
  Camera,
  Play,
  Pause,
  Grid,
  LayoutList,
  Mountain,
  Eye,
  Check
} from 'lucide-react';
import { ALL_STATES_AND_UTS, getStateById } from '../data/indiaData';
import { StateData } from '../types/culture';
import { DestinationItem, getDestinationById, DESTINATIONS_DATABASE } from '../data/destinationsDatabase';
import {
  getStateEightCategories,
  CATEGORY_METADATA,
  EightCategoryKey,
  CategoryGalleryItem
} from '../data/stateEightCategories';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
  onSelectState?: (state: StateData, tab?: 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places') => void;
  onSelectDestination?: (dest: DestinationItem) => void;
  onNavigateToSection?: (sectionId: string) => void;
}

type TabType = 'overview' | 'gallery' | 'how-to' | 'festivals' | 'map' | 'monuments' | 'dress' | 'food';

export const HelpModal: React.FC<HelpModalProps> = ({
  isOpen,
  onClose,
  onOpenSearch,
  onSelectState,
  onSelectDestination,
  onNavigateToSection
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // State Reference Image Gallery (8 Categories) State
  const [selectedGalleryStateId, setSelectedGalleryStateId] = useState<string>('KA');
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<EightCategoryKey>('heritage');
  const [gallerySlideIndex, setGallerySlideIndex] = useState<number>(0);
  const [isPlayingGallery, setIsPlayingGallery] = useState<boolean>(true);
  const [gallerySearch, setGallerySearch] = useState<string>('');
  const [galleryViewMode, setGalleryViewMode] = useState<'slideshow' | 'grid'>('slideshow');

  // Auto-slide effect for Gallery Slideshow
  useEffect(() => {
    if (!isPlayingGallery || activeTab !== 'gallery') return;
    const items = getStateEightCategories(selectedGalleryStateId)[selectedCategoryKey] || [];
    if (items.length <= 1) return;

    const timer = setInterval(() => {
      setGallerySlideIndex((prev) => (prev + 1) % items.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlayingGallery, activeTab, selectedGalleryStateId, selectedCategoryKey]);

  // Reset slide index when state or category changes
  const handleSelectGalleryState = (stateId: string) => {
    setSelectedGalleryStateId(stateId);
    setGallerySlideIndex(0);
  };

  const handleSelectGalleryCategory = (key: EightCategoryKey) => {
    setSelectedCategoryKey(key);
    setGallerySlideIndex(0);
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleActionClick = (action: () => void) => {
    onClose();
    action();
  };

  const openStateQuickly = (stateId: string, tab: 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' = 'about') => {
    const state = getStateById(stateId);
    if (state && onSelectState) {
      onClose();
      onSelectState(state, tab);
    }
  };

  const openDestinationQuickly = (destId: string) => {
    const dest = getDestinationById(destId);
    if (dest && onSelectDestination) {
      onClose();
      onSelectDestination(dest);
    } else if (dest && onSelectState) {
      openStateQuickly(dest.stateId, 'places');
    }
  };

  const scrollTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF7F2] rounded-2xl shadow-2xl border border-amber-900/20 overflow-hidden flex flex-col max-h-[92vh] text-stone-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ========================================================================= */}
        {/* HEADER: Official Project Title & Sanskrit Heritage Motto                 */}
        {/* ========================================================================= */}
        <div className="relative bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-amber-50 px-6 py-6 sm:px-8 sm:py-7 border-b border-amber-800/40">
          <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
          
          <div className="flex items-start justify-between gap-4 relative z-10">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
                <Compass className="w-3.5 h-3.5" />
                Comprehensive Interactive Guide & Handbook
              </div>

              {/* PROJECT TITLE */}
              <h1 id="help-modal-title" className="text-2xl sm:text-3xl md:text-4xl font-cinzel font-bold text-amber-100 tracking-wide">
                BHĀRATA DARSHAN
              </h1>
              
              <p className="text-sm sm:text-base font-serif text-amber-200/90 italic">
                The Living Cultural Heritage of India — 28 States & 8 Union Territories
              </p>
              
              <p className="text-xs sm:text-sm text-stone-300 max-w-2xl pt-1 leading-relaxed">
                Welcome to your comprehensive portal exploring India&apos;s sacred architecture, pan-India festivals, 
                authentic regional men&apos;s and women&apos;s attire, classical culinary traditions, and an interactive 
                vector map with cinematic multi-view visual galleries.
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors cursor-pointer shrink-0"
              aria-label="Close Help Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1 text-xs sm:text-sm scrollbar-none">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Project Title & Mission
            </button>

            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'gallery'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold ring-2 ring-amber-400/40'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Camera className="w-4 h-4 text-amber-300" />
              State Reference Image Gallery (8 Categories)
            </button>

            <button
              onClick={() => setActiveTab('how-to')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'how-to'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              How to Operate (Step-by-Step)
            </button>

            <button
              onClick={() => setActiveTab('festivals')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'festivals'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Festival Calendar
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <MapPin className="w-4 h-4" />
              Interactive Map
            </button>

            <button
              onClick={() => setActiveTab('monuments')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'monuments'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Landmark className="w-4 h-4" />
              Historical Places & 4📷 Views
            </button>

            <button
              onClick={() => setActiveTab('dress')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'dress'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Shirt className="w-4 h-4" />
              Dress Codes & Men&apos;s Attire
            </button>

            <button
              onClick={() => setActiveTab('food')}
              className={`px-3.5 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'food'
                  ? 'bg-amber-600 text-white shadow-sm font-semibold'
                  : 'bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Utensils className="w-4 h-4" />
              Cuisine & Performing Arts
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BODY CONTENT AREA                                                         */}
        {/* ========================================================================= */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-[#FAF7F2]">
          
          {/* TAB 1: OVERVIEW & PROJECT TITLE */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-amber-200/70 shadow-xs">
                <div className="flex items-center gap-3 text-amber-800 font-cinzel font-bold text-lg mb-2">
                  <Compass className="w-5 h-5 text-amber-600" />
                  Project Identity: BHĀRATA DARSHAN (भारत दर्शन)
                </div>
                <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
                  <strong>BHĀRATA DARSHAN</strong> is an encyclopaedic, visually opulent cultural portal dedicated to the 
                  unbroken 5,000-year civilizational stream of India. Rather than superficial overviews, the platform houses 
                  in-depth dossiers across all <strong>28 sovereign States</strong> and <strong>8 Union Territories</strong>, 
                  capturing their distinctive architectural paradigms, classical performing arts, sacred festival cycles, 
                  indigenous food cultures, and authentic traditional dress codes.
                </p>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-100">
                    <span className="block text-2xl font-cinzel font-bold text-amber-800">28</span>
                    <span className="text-xs text-stone-600 font-medium">Indian States</span>
                  </div>
                  <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-100">
                    <span className="block text-2xl font-cinzel font-bold text-amber-800">8</span>
                    <span className="text-xs text-stone-600 font-medium">Union Territories</span>
                  </div>
                  <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-100">
                    <span className="block text-2xl font-cinzel font-bold text-amber-800">120+</span>
                    <span className="text-xs text-stone-600 font-medium">Sacred Monuments</span>
                  </div>
                  <div className="bg-amber-50/70 p-3 rounded-lg border border-amber-100">
                    <span className="block text-2xl font-cinzel font-bold text-amber-800">300+</span>
                    <span className="text-xs text-stone-600 font-medium">Cinematic Views</span>
                  </div>
                </div>
              </div>

              {/* Core Pillars */}
              <div>
                <h3 className="text-base font-cinzel font-bold text-stone-900 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-700" />
                  What Makes This Platform Authentic & Effective
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-xl border border-stone-200/80 shadow-2xs hover:border-amber-400 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center mb-3">
                      <Camera className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-stone-900 text-sm mb-1">Multi-Perspective Visuals</h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      No single static images. Every place, state header, and category boasts 3 to 4+ high-definition 
                      perspectives with smooth Ken Burns cinematic panning motion.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-stone-200/80 shadow-2xs hover:border-amber-400 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                      <Shirt className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-stone-900 text-sm mb-1">Authentic Men&apos;s & Women&apos;s Attire</h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Accurate regional dress codes: Gujarat&apos;s Kediyu & Chorno, Tamil Nadu&apos;s Veshti, Kashmir&apos;s Phiran, 
                      Bengal&apos;s Dhoti-Kurta, and Odisha&apos;s Sambalpuri weaves rather than generic stock pictures.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-stone-200/80 shadow-2xs hover:border-amber-400 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-stone-900 text-sm mb-1">Smart Vector Map Navigation</h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Typo-tolerant search (`odise`, `gujrat`, `kasi`), zone filtering (North, South, East, West, Central, Northeast), 
                      hover previews, and deep-link modal tabs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Jump Bar */}
              <div className="bg-amber-100/60 p-4 rounded-xl border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-medium text-amber-950">
                  Ready to test it? Try universal search or jump directly into the interactive map.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleActionClick(() => onOpenSearch && onOpenSearch())}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                    Open Search (Press /)
                  </button>
                  <button
                    onClick={() => scrollTo('interactive-map')}
                    className="px-3 py-1.5 text-xs font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-lg shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-amber-700" />
                    Go to Map
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB: STATE REFERENCE IMAGE GALLERY (8 AUTHENTIC CATEGORIES)               */}
          {/* ========================================================================= */}
          {activeTab === 'gallery' && (() => {
            const currentEightCategories = getStateEightCategories(selectedGalleryStateId);
            const selectedStateData = getStateById(selectedGalleryStateId);
            const categoryItems: CategoryGalleryItem[] =
              currentEightCategories[selectedCategoryKey] || [];
            const safeSlideIndex =
              categoryItems.length > 0 ? gallerySlideIndex % categoryItems.length : 0;
            const currentItem: CategoryGalleryItem | undefined = categoryItems[safeSlideIndex];

            // Filter states by search
            const filteredGalleryStates = ALL_STATES_AND_UTS.filter((st) => {
              const q = gallerySearch.trim().toLowerCase();
              return !q || st.name.toLowerCase().includes(q) || st.id.toLowerCase().includes(q) || st.capital.toLowerCase().includes(q);
            });

            const categoryTabKeys: EightCategoryKey[] = [
              'heritage',
              'temples',
              'tourist',
              'topography',
              'food',
              'culture',
              'dress',
              'festivals'
            ];

            return (
              <div className="space-y-6">
                {/* Header Banner */}
                <div className="bg-white p-6 rounded-2xl border border-amber-200/80 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-2">
                        <Camera className="w-3.5 h-3.5 text-amber-700" />
                        <span>State Reference Image Gallery (8 Categories)</span>
                      </div>
                      <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-stone-900">
                        {currentEightCategories.stateName} — Authentic Multi-Image Archives
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl leading-relaxed">
                        Every state and union territory features rich visual archives (&gt;3 to 8 verified photographs per category). 
                        Zero cross-state pollution: authentic temples, topography, gastronomy, and cultural heritage.
                      </p>
                    </div>

                    {/* View Switcher: Slideshow vs Grid */}
                    <div className="flex items-center gap-1.5 bg-stone-100 p-1.5 rounded-xl border border-stone-200 self-start sm:self-auto shrink-0">
                      <button
                        onClick={() => setGalleryViewMode('slideshow')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                          galleryViewMode === 'slideshow'
                            ? 'bg-amber-700 text-white shadow-xs'
                            : 'text-stone-700 hover:text-stone-950 hover:bg-stone-200'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Slideshow</span>
                      </button>
                      <button
                        onClick={() => setGalleryViewMode('grid')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                          galleryViewMode === 'grid'
                            ? 'bg-amber-700 text-white shadow-xs'
                            : 'text-stone-700 hover:text-stone-950 hover:bg-stone-200'
                        }`}
                      >
                        <Grid className="w-3.5 h-3.5" />
                        <span>All Photos ({categoryItems.length})</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* State Picker & Search Bar */}
                <div className="bg-stone-900 text-white p-4 rounded-2xl border border-stone-800 shadow-md space-y-3">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                      <MapPin className="w-4 h-4 text-amber-500" />
                      <span>Select State or Union Territory (All 36 Available):</span>
                    </div>

                    {/* Quick Search Input */}
                    <div className="relative max-w-xs w-full">
                      <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Filter states (e.g. Ladakh, Kerala, Sikkim)..."
                        value={gallerySearch}
                        onChange={(e) => setGallerySearch(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 text-xs bg-stone-800 border border-stone-700 rounded-lg text-white placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  {/* Horizontal Scrollable State Badges */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                    {filteredGalleryStates.map((st) => {
                      const isSelected = selectedGalleryStateId === st.id;
                      return (
                        <button
                          key={st.id}
                          onClick={() => handleSelectGalleryState(st.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-amber-600 text-white font-bold shadow-sm ring-2 ring-amber-400/50'
                              : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700 hover:text-white border border-stone-700/60'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block"
                            style={{ backgroundColor: st.mapColor }}
                          />
                          <span>{st.name}</span>
                          <span className="text-[10px] opacity-75 font-mono">({st.id})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 8 Categories Navigation Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {categoryTabKeys.map((key, idx) => {
                    const isSelected = selectedCategoryKey === key;
                    const meta = CATEGORY_METADATA[key];
                    const count = (currentEightCategories[key] || []).length;

                    return (
                      <button
                        key={key}
                        onClick={() => handleSelectGalleryCategory(key)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                          isSelected
                            ? 'bg-amber-700 text-white border-amber-600 shadow-md ring-2 ring-amber-500/30'
                            : 'bg-white hover:bg-amber-50/50 border-stone-200 text-stone-800'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold truncate">
                            {meta.label}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              isSelected
                                ? 'bg-black/30 text-amber-200'
                                : 'bg-stone-100 text-amber-800'
                            }`}
                          >
                            {count} Photos
                          </span>
                        </div>
                        <span
                          className={`text-[11px] truncate font-serif italic ${
                            isSelected ? 'text-amber-100' : 'text-stone-500'
                          }`}
                        >
                          {meta.countBadge}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* VISUAL VIEWER: SLIDESHOW MODE OR FULL GRID MODE */}
                {galleryViewMode === 'slideshow' && currentItem ? (
                  <div className="bg-stone-950 rounded-2xl overflow-hidden border border-stone-800 shadow-xl relative text-white">
                    {/* Main High-Res Slide Container */}
                    <div className="relative aspect-[16/9] sm:aspect-[16/10] max-h-[500px] w-full overflow-hidden bg-black flex items-center justify-center">
                      <img
                        key={currentItem.url}
                        src={currentItem.url}
                        alt={currentItem.title}
                        className="w-full h-full object-cover animate-in fade-in zoom-in-105 duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-stone-950/20" />

                      {/* Top Bar on Slide */}
                      <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-amber-300 text-xs font-semibold border border-amber-500/40">
                            {CATEGORY_METADATA[selectedCategoryKey].label}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-stone-300 text-xs font-mono">
                            {safeSlideIndex + 1} / {categoryItems.length}
                          </span>
                        </div>

                        {/* Slideshow Play / Pause Control */}
                        <button
                          onClick={() => setIsPlayingGallery((prev) => !prev)}
                          className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md hover:bg-black text-xs font-semibold flex items-center gap-1.5 border border-white/20 cursor-pointer text-stone-200 hover:text-white transition-colors"
                          title={isPlayingGallery ? 'Pause Auto-Slideshow' : 'Play Auto-Slideshow'}
                        >
                          {isPlayingGallery ? (
                            <>
                              <Pause className="w-3.5 h-3.5 text-amber-400" />
                              <span>Auto-Slide On</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Paused</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Prev / Next Floating Arrows */}
                      <button
                        onClick={() =>
                          setGallerySlideIndex(
                            (prev) => (prev - 1 + categoryItems.length) % categoryItems.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-amber-700/80 backdrop-blur-md text-white border border-white/20 transition-all cursor-pointer z-10"
                        aria-label="Previous Photo"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        onClick={() =>
                          setGallerySlideIndex((prev) => (prev + 1) % categoryItems.length)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-amber-700/80 backdrop-blur-md text-white border border-white/20 transition-all cursor-pointer z-10"
                        aria-label="Next Photo"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Bottom Caption Overlay */}
                      <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 z-10 space-y-1.5">
                        <div className="flex items-center gap-2 text-amber-400 text-xs font-medium">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span>{currentItem.location}</span>
                          <span>·</span>
                          <span className="text-stone-300 font-serif italic">{currentItem.subtitle}</span>
                        </div>
                        <h4 className="font-cinzel text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-wide">
                          {currentItem.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-stone-200 line-clamp-2 max-w-3xl font-sans leading-relaxed">
                          {currentItem.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Thumbnail Strip */}
                    <div className="p-3 bg-stone-900 border-t border-stone-800 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin flex-1">
                        {categoryItems.map((item, idx) => {
                          const isThumbActive = idx === safeSlideIndex;
                          return (
                            <button
                              key={idx}
                              onClick={() => setGallerySlideIndex(idx)}
                              className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border transition-all cursor-pointer ${
                                isThumbActive
                                  ? 'border-amber-400 ring-2 ring-amber-400/50 scale-105'
                                  : 'border-white/10 opacity-60 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={item.url}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          );
                        })}
                      </div>

                      {/* Explore Deep Button */}
                      <button
                        onClick={() => {
                          const tabTarget =
                            selectedCategoryKey === 'heritage' || selectedCategoryKey === 'tourist'
                              ? 'places'
                              : selectedCategoryKey === 'food'
                              ? 'food'
                              : selectedCategoryKey === 'dress'
                              ? 'dressing'
                              : selectedCategoryKey === 'festivals'
                              ? 'festivals'
                              : 'culture';
                          openStateQuickly(selectedGalleryStateId, tabTarget);
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 shadow-md"
                      >
                        <span>Open State Dossier</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  /* GRID MODE: ALL PHOTOS IN CATEGORY DISPLAYED SIMULTANEOUSLY */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categoryItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-shadow group flex flex-col"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                          <img
                            src={item.url}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] text-amber-300 font-semibold border border-amber-500/30">
                            #{idx + 1}
                          </div>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="text-[11px] text-amber-800 font-medium flex items-center gap-1 mb-1">
                              <MapPin className="w-3 h-3 text-amber-600 shrink-0" />
                              <span className="truncate">{item.location}</span>
                            </div>
                            <h5 className="font-cinzel font-bold text-sm text-stone-900 mb-1 leading-snug">
                              {item.title}
                            </h5>
                            <p className="text-xs text-stone-500 font-serif italic mb-2 line-clamp-1">
                              {item.subtitle}
                            </p>
                            <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-stone-500 uppercase">
                              Verified Authentic
                            </span>
                            <button
                              onClick={() => {
                                setGallerySlideIndex(idx);
                                setGalleryViewMode('slideshow');
                              }}
                              className="text-xs font-semibold text-amber-700 hover:text-amber-900 cursor-pointer flex items-center gap-1"
                            >
                              <span>View Slideshow</span>
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* TAB 2: STEP-BY-STEP OPERATION GUIDE */}
          {activeTab === 'how-to' && (
            <div className="space-y-6">
              <div className="border-b border-stone-200 pb-3">
                <h3 className="text-lg font-cinzel font-bold text-stone-900">
                  Step-by-Step: How to Operate This Website from Search to State Selection
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  Follow these 6 intuitive steps to navigate seamlessly through India&apos;s living cultural encyclopedia.
                </p>
              </div>

              <div className="space-y-4">
                {/* STEP 1 */}
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-stone-200 shadow-2xs">
                  <div className="w-9 h-9 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                    1
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-stone-900 text-sm sm:text-base flex items-center gap-2">
                        <Search className="w-4 h-4 text-amber-700" />
                        Step 1: Universal Cultural Search (Keyboard: <kbd className="px-1.5 py-0.5 bg-stone-100 border border-stone-300 rounded text-xs font-mono">/</kbd>)
                      </h4>
                      <span className="text-[11px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded">Anywhere on Page</span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      Click the <strong>&quot;Search Heritage&quot;</strong> button in the header or hit the <kbd className="px-1 py-0.5 bg-stone-100 border text-xs font-mono">/</kbd> key. 
                      You can type state names, capitals, temples, festivals, or even typos:
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="text-xs bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200/80">Try typing &apos;odise&apos; or &apos;orissa&apos;</span>
                      <span className="text-xs bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200/80">Try &apos;gujrat&apos; or &apos;modhera&apos;</span>
                      <span className="text-xs bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200/80">Try &apos;kathakali&apos; or &apos;dhokla&apos;</span>
                    </div>
                    <p className="text-xs text-amber-800 italic pt-1">
                      💡 Tip: Every search result displays a 4-photo cinematic thumbnail strip with a &quot;4📷 Cinematic Views&quot; badge!
                    </p>
                  </div>
                </div>

                {/* STEP 2 */}
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-stone-200 shadow-2xs">
                  <div className="w-9 h-9 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                    2
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h4 className="font-semibold text-stone-900 text-sm sm:text-base flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-700" />
                      Step 2: Interactive SVG Map Navigation & Hover Previews
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      Scroll to the <strong>Interactive Map</strong> section. The map renders the full vector projection of India with all 28 states and 8 Union Territories.
                    </p>
                    <ul className="text-xs sm:text-sm text-stone-600 list-disc list-inside space-y-1 pl-1">
                      <li><strong>Hover over any state:</strong> Instantly view an interactive tooltip with 3 thumbnail cultural previews, capital name, and official languages.</li>
                      <li><strong>Regional Zone Filters:</strong> Click pills above the map (North, South, East, West, Central, Northeast) to highlight regional clusters.</li>
                      <li><strong>Zoom & Reset:</strong> Use the <kbd>+</kbd> and <kbd>-</kbd> controls to zoom into specific states.</li>
                    </ul>
                  </div>
                </div>

                {/* STEP 3 */}
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-stone-200 shadow-2xs">
                  <div className="w-9 h-9 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                    3
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h4 className="font-semibold text-stone-900 text-sm sm:text-base flex items-center gap-2">
                      <Play className="w-4 h-4 text-amber-700" />
                      Step 3: Spotlight Deck & State Quick-Select Directory
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      On the right-hand panel of the map, you&apos;ll find:
                    </p>
                    <ul className="text-xs sm:text-sm text-stone-600 list-disc list-inside space-y-1 pl-1">
                      <li><strong>The Spotlight Deck:</strong> A live cinematic showcase cycling through states with high-res landscape and monument slideshows. Click &quot;Explore Dossier&quot; to open directly.</li>
                      <li><strong>Alphabetical Directory & Search:</strong> Search by state or filter by All States vs Union Territories to find any region within seconds.</li>
                    </ul>
                  </div>
                </div>

                {/* STEP 4 */}
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-stone-200 shadow-2xs">
                  <div className="w-9 h-9 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                    4
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h4 className="font-semibold text-stone-900 text-sm sm:text-base flex items-center gap-2">
                      <Layers className="w-4 h-4 text-amber-700" />
                      Step 4: Full State Cultural Dossier & 7 Thematic Tabs
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      Clicking any state launches the comprehensive full-screen <strong>State Modal</strong>. Inside, you have 7 dedicated tabs:
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                      <div className="p-2 bg-stone-50 rounded border border-stone-200">
                        <strong className="block text-stone-800">1. Overview</strong>
                        <span className="text-stone-500">Geography & Emblems</span>
                      </div>
                      <div className="p-2 bg-stone-50 rounded border border-stone-200">
                        <strong className="block text-stone-800">2. Living Customs</strong>
                        <span className="text-stone-500">Ethos & Traditions</span>
                      </div>
                      <div className="p-2 bg-stone-50 rounded border border-stone-200">
                        <strong className="block text-stone-800">3. Gastronomy</strong>
                        <span className="text-stone-500">Thalis & Signature Dishes</span>
                      </div>
                      <div className="p-2 bg-stone-50 rounded border border-stone-200">
                        <strong className="block text-stone-800">4. Attire / Dress</strong>
                        <span className="text-stone-500">Men&apos;s & Women&apos;s Culture</span>
                      </div>
                      <div className="p-2 bg-stone-50 rounded border border-stone-200">
                        <strong className="block text-stone-800">5. Festivals</strong>
                        <span className="text-stone-500">Rituals & Sacred Dates</span>
                      </div>
                      <div className="p-2 bg-stone-50 rounded border border-stone-200">
                        <strong className="block text-stone-800">6. Performing Arts</strong>
                        <span className="text-stone-500">Classical & Folk Dances</span>
                      </div>
                      <div className="p-2 bg-stone-50 rounded border border-stone-200 col-span-2">
                        <strong className="block text-stone-800">7. Historical Monuments & Places</strong>
                        <span className="text-stone-500">Multi-Angle 4📷 Cinematic Galleries</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEP 5 */}
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-stone-200 shadow-2xs">
                  <div className="w-9 h-9 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                    5
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h4 className="font-semibold text-stone-900 text-sm sm:text-base flex items-center gap-2">
                      <Camera className="w-4 h-4 text-amber-700" />
                      Step 5: Cinematic Multi-Photo Slideshows (Ken Burns & Lightbox)
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      Every monument and category features <strong>more than 3 high-definition images</strong>:
                    </p>
                    <ul className="text-xs sm:text-sm text-stone-600 list-disc list-inside space-y-1 pl-1">
                      <li><strong>Autoplay with Ken Burns motion:</strong> Slides automatically pan smoothly and transition every 4.5 seconds.</li>
                      <li><strong>Manual Controls:</strong> Use left/right arrows or click the bottom indicator dots to switch perspectives manually.</li>
                      <li><strong>Pause / Play:</strong> Toggle the pause icon to study intricate stone carvings or textile weaves.</li>
                      <li><strong>Full-screen Lightbox:</strong> Click any photo or thumbnail to expand it to full viewport resolution.</li>
                    </ul>
                  </div>
                </div>

                {/* STEP 6 */}
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-stone-200 shadow-2xs">
                  <div className="w-9 h-9 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                    6
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h4 className="font-semibold text-stone-900 text-sm sm:text-base flex items-center gap-2">
                      <Bookmark className="w-4 h-4 text-amber-700" />
                      Step 6: State Comparison & Saved Destinations
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      Save destinations to your personal bucket list using the <strong>Bookmark (Save)</strong> button on any state card or inside the dossier. 
                      You can also click <strong>&quot;Compare with Another State&quot;</strong> to put two states side-by-side and explore their geographical, gastronomic, and architectural nuances.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FESTIVAL CALENDAR */}
          {activeTab === 'festivals' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-amber-800 font-cinzel font-bold text-lg">
                  <Calendar className="w-5 h-5 text-amber-600" />
                  Pan-India Festival Calendar: The Sacred Cosmic Cycles
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  Indian festivals are rooted in the rhythmic cycles of nature, agricultural harvests, solstice transitions, 
                  and planetary alignments. The <strong>Festival Calendar</strong> organizes these sacred celebrations across all 12 calendar months:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200/80 space-y-2">
                    <h4 className="font-semibold text-amber-950 text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-700" />
                      Solar vs Lunar Dates
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      While festivals like <em>Makar Sankranti</em> and <em>Baisakhi</em> follow the solar transition (Sankranti), 
                      festivals like <em>Diwali</em>, <em>Navratri</em>, and <em>Holi</em> align with the Lunar Tithi (Purnima or Amavasya). 
                      The calendar displays both Gregorian months and indigenous seasonal context.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200/80 space-y-2">
                    <h4 className="font-semibold text-amber-950 text-sm flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-700" />
                      Direct Deep-Linking to States
                    </h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Every festival card (e.g. Gujarat&apos;s <em>Navratri Garba</em>, Odisha&apos;s <em>Rath Yatra</em>, Kerala&apos;s <em>Onam</em>, 
                      Assam&apos;s <em>Rongali Bihu</em>) contains a &quot;View State Festival Rituals&quot; button that instantly transports you to the host state&apos;s dossier.
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    onClick={() => scrollTo('festival-calendar')}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    Jump to Interactive Festival Calendar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: INTERACTIVE MAP */}
          {activeTab === 'map' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-amber-800 font-cinzel font-bold text-lg">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  Interactive Cultural Map of India (28 States & 8 UTs)
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  The centerpiece of the application is a fully reactive, high-precision SVG vector map of India. 
                  Designed to bridge geography and living heritage, the map provides:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 bg-stone-50 rounded-lg border border-stone-200">
                    <h5 className="font-semibold text-stone-900 text-xs mb-1">6 Cultural Zones</h5>
                    <p className="text-xs text-stone-600">
                      Northern Himalaya & Plains, Southern Peninsular, Eastern Gangetic & Delta, Western Desert & Coast, Central Heartland, and the Seven Sisters of the Northeast.
                    </p>
                  </div>
                  <div className="p-3.5 bg-stone-50 rounded-lg border border-stone-200">
                    <h5 className="font-semibold text-stone-900 text-xs mb-1">Instant 3-Photo Tooltip</h5>
                    <p className="text-xs text-stone-600">
                      Hover over any boundary line to reveal the state&apos;s capital, language, and a mini carousel preview of its iconic monuments and cultural hallmarks.
                    </p>
                  </div>
                  <div className="p-3.5 bg-stone-50 rounded-lg border border-stone-200">
                    <h5 className="font-semibold text-stone-900 text-xs mb-1">Typo-Tolerant Search</h5>
                    <p className="text-xs text-stone-600">
                      Even if you spell Odisha as &apos;odise&apos; or Gujarat as &apos;gujrat&apos;, the map engine automatically highlights the correct state.
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() => scrollTo('interactive-map')}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4" />
                    Explore Vector Map Now
                  </button>
                  <button
                    onClick={() => openStateQuickly('GJ', 'about')}
                    className="px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-100/70 hover:bg-amber-200/80 rounded-lg transition-colors cursor-pointer"
                  >
                    Quick View: Gujarat
                  </button>
                  <button
                    onClick={() => openStateQuickly('OD', 'about')}
                    className="px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-100/70 hover:bg-amber-200/80 rounded-lg transition-colors cursor-pointer"
                  >
                    Quick View: Odisha
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: HISTORICAL PLACES & 4-PHOTO MULTI-VIEW MONUMENTS */}
          {activeTab === 'monuments' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-amber-800 font-cinzel font-bold text-lg">
                  <Landmark className="w-5 h-5 text-amber-600" />
                  Historical Places & Multi-Angle Cinematic Galleries (3+ to 4+ Photos)
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  Indian architectural wonders are three-dimensional masterworks of geometry, acoustics, and sacred cosmology. 
                  A single static image cannot convey the grandeur of a subterranean stepwell or an intricately carved stone chariot.
                </p>

                <div className="bg-amber-50/70 p-4 rounded-lg border border-amber-200 space-y-2">
                  <h4 className="font-semibold text-amber-950 text-sm flex items-center gap-2">
                    <Camera className="w-4 h-4 text-amber-700" />
                    Guaranteed Multi-Photo Archives per Monument
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    Every landmark in our repository features <strong>more than 3 high-resolution authentic photographs</strong> covering:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-stone-600">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-600" />
                      Panoramic Exterior Perspective
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-600" />
                      Sacred Stepwell / Water Tank (Kund) Architecture
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-600" />
                      Macro Relief Sculptures & Pillar Carvings
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-600" />
                      Sanctum Sanctorum & Celestial Mandapa Views
                    </div>
                  </div>
                </div>

                {/* Highlighted Monuments & Directions */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-stone-900 text-sm">Instant Landmark Dossiers & Directions:</h4>
                    <span className="text-[11px] text-amber-800 font-medium">Click any place for 8+ photos & Google Maps routing</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    <div 
                      onClick={() => openDestinationQuickly('taj-mahal')}
                      className="p-3 bg-white hover:bg-amber-50/80 rounded-xl border border-stone-200 hover:border-amber-400 transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded">Agra, UP</span>
                        <span className="text-[10px] text-emerald-700 font-medium">8 Photos + Directions</span>
                      </div>
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800 mt-1">Taj Mahal</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">UNESCO World Heritage • Makrana marble symmetry & Charbagh</p>
                    </div>

                    <div 
                      onClick={() => openDestinationQuickly('hampi')}
                      className="p-3 bg-white hover:bg-amber-50/80 rounded-xl border border-stone-200 hover:border-amber-400 transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded">Karnataka</span>
                        <span className="text-[10px] text-emerald-700 font-medium">8 Photos + Directions</span>
                      </div>
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800 mt-1">Hampi (Vijayanagara)</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">UNESCO World Heritage • Monolithic Stone Chariot & Virupaksha</p>
                    </div>

                    <div 
                      onClick={() => openDestinationQuickly('meenakshi-temple')}
                      className="p-3 bg-white hover:bg-amber-50/80 rounded-xl border border-stone-200 hover:border-amber-400 transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded">Madurai, TN</span>
                        <span className="text-[10px] text-emerald-700 font-medium">8 Photos + Directions</span>
                      </div>
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800 mt-1">Meenakshi Amman Temple</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">33,000 sculptures, 14 towering gopurams & 1000-pillar hall</p>
                    </div>

                    <div 
                      onClick={() => openDestinationQuickly('charminar')}
                      className="p-3 bg-white hover:bg-amber-50/80 rounded-xl border border-stone-200 hover:border-amber-400 transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded">Hyderabad, TG</span>
                        <span className="text-[10px] text-emerald-700 font-medium">8 Photos + Directions</span>
                      </div>
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800 mt-1">Charminar</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">1591 CE Qutb Shahi monument with four 56m minarets & Laad Bazaar</p>
                    </div>

                    <div 
                      onClick={() => openDestinationQuickly('city-palace-jaipur')}
                      className="p-3 bg-white hover:bg-amber-50/80 rounded-xl border border-stone-200 hover:border-amber-400 transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded">Jaipur, RJ</span>
                        <span className="text-[10px] text-emerald-700 font-medium">8 Photos + Directions</span>
                      </div>
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800 mt-1">City Palace & Hawa Mahal</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">Peacock Gate, Chandra Mahal & 953-jharokha Palace of Winds</p>
                    </div>

                    <div 
                      onClick={() => openDestinationQuickly('varanasi-ghats')}
                      className="p-3 bg-white hover:bg-amber-50/80 rounded-xl border border-stone-200 hover:border-amber-400 transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded">Varanasi, UP</span>
                        <span className="text-[10px] text-emerald-700 font-medium">8 Photos + Directions</span>
                      </div>
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800 mt-1">Varanasi Ghats & Kashi</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">84 sacred river ghats, twilight Ganga Aarti & Jyotirlinga</p>
                    </div>

                    <div 
                      onClick={() => openDestinationQuickly('konark-sun-temple')}
                      className="p-3 bg-white hover:bg-amber-50/80 rounded-xl border border-stone-200 hover:border-amber-400 transition-all cursor-pointer group shadow-2xs col-span-1 sm:col-span-2 md:col-span-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded">Konark, Odisha</span>
                        <span className="text-[10px] text-emerald-700 font-medium">Verified 8 Photos + Directions</span>
                      </div>
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800 mt-1">Konark Sun Temple (Black Pagoda)</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">13th-century 24-spoke solar chariot sundial wheel, Jagamohana hall, Natamandira dance pavilion & war steeds</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: DRESS CODES & MEN'S ATTIRE CULTURE */}
          {activeTab === 'dress' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 text-amber-800 font-cinzel font-bold text-lg">
                  <Shirt className="w-5 h-5 text-amber-600" />
                  Authentic Cultural Attire & State-Specific Men&apos;s Dress Culture
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  Traditional Indian dress is not a one-size-fits-all saree. Each region has evolved unique textile weaving techniques, 
                  protective climatic silhouettes, and distinguished ceremonial garments for both <strong>Men</strong> and <strong>Women</strong>.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* MEN'S DRESS CULTURE */}
                  <div className="p-4 rounded-xl bg-orange-50/60 border border-orange-200/80 space-y-2.5">
                    <div className="flex items-center gap-2 text-orange-950 font-semibold text-sm">
                      <Shirt className="w-4 h-4 text-orange-700" />
                      Authentic Men&apos;s Traditional Attire (By State)
                    </div>
                    <ul className="text-xs text-stone-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>Gujarat:</strong> <em>Kediyu & Chorno</em> — pleated flared frock-style jacket embellished with mirror-work, gathered dhoti trousers, and colorful Bandhani Phento (turban).
                      </li>
                      <li>
                        <strong>Tamil Nadu & Kerala:</strong> <em>Veshti / Mundu & Angavastram</em> — unstitched pure white cotton/silk cloth with golden Zari borders draped around the waist with a shoulder sash.
                      </li>
                      <li>
                        <strong>Odisha & Bengal:</strong> <em>Dhoti & Kurta / Gamucha</em> — finely woven Sambalpuri/Khandua handloom dhoti with hand-woven tribal motifs and red Gamucha.
                      </li>
                      <li>
                        <strong>Punjab:</strong> <em>Kurta, Tehmat / Chadra & Pagri</em> — tailored vibrant kurtas with Turrl-style pleated pagri headdress.
                      </li>
                      <li>
                        <strong>Kashmir:</strong> <em>Pheran & Karakul</em> — warm embroidered woolen cloak worn over Shalwar with Kashmiri skullcap.
                      </li>
                      <li>
                        <strong>Assam:</strong> <em>Dhoti & Gamosa</em> — white Pat or Muga silk attire complemented by the red-and-white woven sacred Gamosa.
                      </li>
                    </ul>
                  </div>

                  {/* WOMEN'S WEAVES & DRAPES */}
                  <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-2.5">
                    <div className="flex items-center gap-2 text-amber-950 font-semibold text-sm">
                      <Sparkles className="w-4 h-4 text-amber-700" />
                      Women&apos;s Regional Drapes & Heirlooms
                    </div>
                    <ul className="text-xs text-stone-700 space-y-2 leading-relaxed">
                      <li>
                        <strong>Gujarat:</strong> <em>Chaniya Choli & Patola</em> — double-ikat Patan Patola silk and heavily mirrored ghagras for Navratri Ras Garba.
                      </li>
                      <li>
                        <strong>Odisha:</strong> <em>Sambalpuri & Bomkai Sarees</em> — intricate Bandha tie-dye weaves inspired by Lord Jagannath and temple motifs.
                      </li>
                      <li>
                        <strong>Maharashtra:</strong> <em>Nauvari Saree</em> — traditional nine-yard kashta drape allowing free horse-riding movement, worn with pearl Nath.
                      </li>
                      <li>
                        <strong>Tamil Nadu:</strong> <em>Kanjeevaram Silk</em> — temple border heavy mulberry silk woven with pure silver Zari dipped in gold.
                      </li>
                      <li>
                        <strong>Assam:</strong> <em>Mekhela Chador</em> — two-piece attire woven from naturally golden wild Muga and Eri silk.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2">
                  <button
                    onClick={() => openStateQuickly('GJ', 'dressing')}
                    className="px-3.5 py-1.5 text-xs font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-lg shadow-2xs transition-colors cursor-pointer"
                  >
                    View Gujarat Men&apos;s Kediyu & Attire
                  </button>
                  <button
                    onClick={() => openStateQuickly('OD', 'dressing')}
                    className="px-3.5 py-1.5 text-xs font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-lg shadow-2xs transition-colors cursor-pointer"
                  >
                    View Odisha Sambalpuri & Attire
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: CUISINE & PERFORMING ARTS */}
          {activeTab === 'food' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-2xs space-y-4">
                <div className="flex items-center gap-2 text-amber-800 font-cinzel font-bold text-lg">
                  <Utensils className="w-5 h-5 text-amber-600" />
                  Gastronomy & Classical Performing Arts
                </div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  Indian culinary heritage operates on the Ayurvedic science of six tastes (<em>Shad-Rasa</em>: sweet, sour, salty, pungent, bitter, and astringent). 
                  Simultaneously, India&apos;s performance traditions balance <em>Natya</em> (drama), <em>Nritta</em> (pure dance), and <em>Nritya</em> (expressive storytelling).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-2">
                    <h5 className="font-semibold text-stone-900 text-xs sm:text-sm flex items-center gap-2">
                      <Utensils className="w-4 h-4 text-amber-700" />
                      Authentic Thalis & Indigenous Cuisines
                    </h5>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      From Gujarat&apos;s sweet-and-savory thali with Dhokla, Khandvi, and Undhiyu to Odisha&apos;s temple Dalma, Pakhala Bhata, and Chhena Poda; 
                      from Kerala&apos;s Sadhya on banana leaf to Rajasthan&apos;s Dal Baati Churma—each state profile highlights authentic dishes with visual references.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-2">
                    <h5 className="font-semibold text-stone-900 text-xs sm:text-sm flex items-center gap-2">
                      <Music className="w-4 h-4 text-amber-700" />
                      Classical & Folk Dance Forms
                    </h5>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Learn about the 8 classical forms recognized by the Sangeet Natak Akademi (Bharatnatyam, Kathak, Kathakali, Odissi, Kuchipudi, Manipuri, Mohiniyattam, Sattriya) 
                      and energetic community folk dances like Garba, Bhangra, Bihu, and Rouf.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2">
                  <button
                    onClick={() => openStateQuickly('GJ', 'food')}
                    className="px-3.5 py-1.5 text-xs font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-lg shadow-2xs transition-colors cursor-pointer"
                  >
                    View Gujarati Thali & Dhokla
                  </button>
                  <button
                    onClick={() => openStateQuickly('OD', 'dance')}
                    className="px-3.5 py-1.5 text-xs font-semibold text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-lg shadow-2xs transition-colors cursor-pointer"
                  >
                    View Odissi Classical Dance
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* FOOTER BAR: Instant Quick Actions & Close                                 */}
        {/* ========================================================================= */}
        <div className="bg-stone-100 px-6 py-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-stone-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Interactive Guide Ready • Press <kbd className="px-1.5 py-0.5 bg-white border border-stone-300 rounded font-mono text-[11px]">/</kbd> for Instant Search</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleActionClick(() => onOpenSearch && onOpenSearch())}
              className="px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              Launch Search
            </button>
            <button
              onClick={() => scrollTo('interactive-map')}
              className="px-4 py-2 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5" />
              Explore Interactive Map
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-100 border border-stone-300 rounded-lg transition-colors cursor-pointer"
            >
              Got it, Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
