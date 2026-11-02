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
  ArrowRight,
  Shirt,
  Utensils,
  Music,
  Compass,
  CheckCircle2,
  Bookmark,
  Scale,
  Camera,
  Play
} from 'lucide-react';
import { ALL_STATES_AND_UTS, getStateById } from '../data/indiaData';
import { StateData } from '../types/culture';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
  onSelectState?: (state: StateData, tab?: 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places') => void;
  onNavigateToSection?: (sectionId: string) => void;
}

type TabType = 'overview' | 'how-to' | 'festivals' | 'map' | 'monuments' | 'dress' | 'food';

export const HelpModal: React.FC<HelpModalProps> = ({
  isOpen,
  onClose,
  onOpenSearch,
  onSelectState,
  onNavigateToSection
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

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

                {/* Highlighted Monuments */}
                <div className="space-y-3 pt-2">
                  <h4 className="font-semibold text-stone-900 text-sm">Explore Key Cultural Monuments:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div 
                      onClick={() => openStateQuickly('GJ', 'places')}
                      className="p-3 bg-stone-50 hover:bg-amber-50/70 rounded-lg border border-stone-200 hover:border-amber-300 transition-all cursor-pointer group"
                    >
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800">Rani ki Vav & Sun Temple Modhera</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">Gujarat • 4+ Authentic Views (Surya Kund, Stepwell, Torana)</p>
                    </div>

                    <div 
                      onClick={() => openStateQuickly('OD', 'places')}
                      className="p-3 bg-stone-50 hover:bg-amber-50/70 rounded-lg border border-stone-200 hover:border-amber-300 transition-all cursor-pointer group"
                    >
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800">Konark Sun Temple & Jagannath Puri</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">Odisha • 4+ Views (Stone Chariot Wheel, Sanctum, Natya Mandapa)</p>
                    </div>

                    <div 
                      onClick={() => openStateQuickly('KA', 'places')}
                      className="p-3 bg-stone-50 hover:bg-amber-50/70 rounded-lg border border-stone-200 hover:border-amber-300 transition-all cursor-pointer group"
                    >
                      <h5 className="font-semibold text-stone-900 text-xs group-hover:text-amber-800">Hampi & Virupaksha Temple</h5>
                      <p className="text-[11px] text-stone-500 mt-0.5">Karnataka • 4+ Views (Stone Chariot, Tungabhadra Boulders)</p>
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
