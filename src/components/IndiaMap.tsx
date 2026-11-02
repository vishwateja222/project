import React, { useState, useMemo } from 'react';
import { StateData, IndianRegion } from '../types/culture';
import { INDIA_MAP_PATHS, INDIA_MAP_VIEWBOX } from '../data/mapPaths';
import { ALL_STATES_AND_UTS, getStateById, STATE_ALIASES } from '../data/indiaData';
import { Search, ZoomIn, ZoomOut, RotateCcw, MapPin, Sparkles, Compass, Eye } from 'lucide-react';
import { CinematicGallery } from './CinematicGallery';
import { getStateCategoryGallery } from '../data/categoryGalleries';

interface IndiaMapProps {
  onSelectState: (state: StateData) => void;
  selectedStateId?: string;
}

const REGIONS: { label: string; value: 'All' | IndianRegion }[] = [
  { label: 'All Regions (36)', value: 'All' },
  { label: 'Northern', value: 'Northern' },
  { label: 'Southern', value: 'Southern' },
  { label: 'Western', value: 'Western' },
  { label: 'Eastern', value: 'Eastern' },
  { label: 'Central', value: 'Central' },
  { label: 'North-Eastern', value: 'North-Eastern' },
  { label: 'Union Territories', value: 'Union Territory' },
];

export const IndiaMap: React.FC<IndiaMapProps> = ({ onSelectState, selectedStateId }) => {
  const [hoveredStateId, setHoveredStateId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<'All' | IndianRegion>('All');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [searchFilter, setSearchFilter] = useState('');

  const hoveredStateData = useMemo(() => {
    if (!hoveredStateId) return null;
    return getStateById(hoveredStateId);
  }, [hoveredStateId]);

  // Filtered list of states for the side quick selector (with alias matching like 'odise' or 'orissa')
  const filteredStates = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return ALL_STATES_AND_UTS.filter((state) => {
      const matchesRegion = selectedRegion === 'All' ? true : state.region === selectedRegion;
      const aliases = STATE_ALIASES[state.id] || [];
      const matchesQuery =
        !q ||
        state.name.toLowerCase().includes(q) ||
        state.capital.toLowerCase().includes(q) ||
        aliases.some((alias) => alias.includes(q) || q.includes(alias));
      return matchesRegion && matchesQuery;
    });
  }, [selectedRegion, searchFilter]);

  // Active state to highlight in the side explorer deck
  const activeSpotlightState = useMemo(() => {
    if (hoveredStateData) return hoveredStateData;
    if (selectedStateId) {
      const st = getStateById(selectedStateId);
      if (st) return st;
    }
    if (filteredStates.length > 0) return filteredStates[0];
    return ALL_STATES_AND_UTS.find((s) => s.id === 'GJ') || ALL_STATES_AND_UTS[0];
  }, [hoveredStateData, selectedStateId, filteredStates]);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <section id="interactive-map" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800 mb-3">
          <Compass className="w-4 h-4 text-amber-600" />
          <span>Interactive Geographical Map</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 tracking-wide mb-4">
          EXPLORE INDIA – ONE COUNTRY, COUNTLESS CULTURES
        </h2>
        <p className="font-serif text-base sm:text-lg text-stone-600 italic">
          "Select any state on the map to discover its traditions, food, clothing, festivals, monuments and cultural identity."
        </p>
      </div>

      {/* Region Filter Segmented Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {REGIONS.map((reg) => {
          const isActive = selectedRegion === reg.value;
          return (
            <button
              key={reg.label}
              onClick={() => setSelectedRegion(reg.value)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-amber-700 text-white shadow-sm ring-2 ring-amber-600/30'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200'
              }`}
            >
              {reg.label}
            </button>
          );
        })}
      </div>

      {/* Main Map + Side Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive SVG Map (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 shadow-sm relative overflow-hidden">
          {/* Top Floating Control Bar */}
          <div className="flex items-center justify-between gap-4 mb-4 z-10 relative">
            <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span>Interactive 28 States & 8 Union Territories</span>
            </div>

            {/* Map Zoom Controls */}
            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg border border-stone-200">
              <button
                onClick={handleZoomIn}
                className="p-1.5 hover:bg-white text-stone-700 rounded transition-colors cursor-pointer"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={handleZoomOut}
                className="p-1.5 hover:bg-white text-stone-700 rounded transition-colors cursor-pointer"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={handleResetZoom}
                className="p-1.5 hover:bg-white text-stone-700 rounded transition-colors cursor-pointer"
                title="Reset View"
                aria-label="Reset View"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive SVG Canvas */}
          <div className="relative w-full aspect-[8/9] max-h-[720px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-sky-50/40 via-amber-50/20 to-emerald-50/30 rounded-xl border border-stone-100">
            <svg
              viewBox={INDIA_MAP_VIEWBOX}
              className="w-full h-full object-contain transition-transform duration-300 ease-out select-none cursor-pointer"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <defs>
                <filter id="map-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
                </filter>
              </defs>

              {/* Ocean / Bay subtle labels */}
              <text x="70" y="680" fill="#94a3b8" fontSize="14" fontFamily="serif" fontStyle="italic" opacity="0.6">
                Arabian Sea
              </text>
              <text x="560" y="660" fill="#94a3b8" fontSize="14" fontFamily="serif" fontStyle="italic" opacity="0.6">
                Bay of Bengal
              </text>
              <text x="290" y="890" fill="#94a3b8" fontSize="14" fontFamily="serif" fontStyle="italic" opacity="0.6">
                Indian Ocean
              </text>

              {/* Render Every State Boundary Path */}
              {INDIA_MAP_PATHS.map((item) => {
                const stateData = getStateById(item.id);
                const isHovered = hoveredStateId === item.id;
                const isSelected = selectedStateId === item.id;
                const matchesRegion =
                  selectedRegion === 'All' || (stateData && stateData.region === selectedRegion);

                const baseFill = stateData?.mapColor || item.defaultColor || '#f97316';

                return (
                  <g key={item.id} className="transition-all duration-200">
                    <path
                      d={item.d}
                      id={`state-path-${item.id}`}
                      fill={baseFill}
                      fillOpacity={
                        isSelected ? 1 : isHovered ? 0.95 : matchesRegion ? 0.75 : 0.25
                      }
                      stroke={isSelected ? '#000' : isHovered ? '#ffffff' : '#ffffff'}
                      strokeWidth={isSelected ? 3 : isHovered ? 2.5 : 1.2}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      className="cursor-pointer transition-all duration-150 ease-out hover:filter drop-shadow-md"
                      onMouseEnter={() => setHoveredStateId(item.id)}
                      onMouseLeave={() => setHoveredStateId(null)}
                      onClick={() => {
                        if (stateData) onSelectState(stateData);
                      }}
                    >
                      <title>{`${item.name} (${stateData?.capital || 'India'})`}</title>
                    </path>

                    {/* State Center Label / Dot for large view */}
                    <circle
                      cx={item.center[0]}
                      cy={item.center[1]}
                      r={isHovered || isSelected ? 4.5 : 2.5}
                      fill={isSelected ? '#b91c1c' : isHovered ? '#ffffff' : '#334155'}
                      stroke="#ffffff"
                      strokeWidth={1}
                      pointerEvents="none"
                    />

                    {/* State Code Label on Map */}
                    <text
                      cx={item.center[0]}
                      cy={item.center[1] - 5}
                      x={item.center[0]}
                      y={item.center[1] - 4}
                      textAnchor="middle"
                      fill={isHovered ? '#000000' : '#1e293b'}
                      fontSize={isHovered ? '11' : '9.5'}
                      fontWeight="bold"
                      fontFamily="sans-serif"
                      pointerEvents="none"
                      className="transition-all"
                    >
                      {item.id}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Hover Tooltip Float Overlay with 3+ Photo Preview */}
            {hoveredStateData && (
              <div className="absolute top-4 left-4 bg-stone-900/95 text-white p-3.5 rounded-xl shadow-xl border border-amber-500/40 backdrop-blur-md pointer-events-none max-w-xs animate-in fade-in zoom-in-95 duration-150 z-20">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-serif font-bold text-base text-amber-200">
                    {hoveredStateData.name}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-600/30 text-amber-300">
                    {hoveredStateData.isUnionTerritory ? 'Union Territory' : 'State'}
                  </span>
                </div>
                <div className="text-xs text-stone-300 mb-2">
                  <span className="text-stone-400">Capital:</span> {hoveredStateData.capital} · <span className="text-stone-400">Region:</span> {hoveredStateData.region}
                </div>

                {/* Mini 3-Photo Preview Grid */}
                <div className="grid grid-cols-3 gap-1 mb-2">
                  {getStateCategoryGallery(hoveredStateData, 'about').slice(0, 3).map((item, pIdx) => (
                    <div key={pIdx} className="h-12 rounded-md overflow-hidden border border-white/10 bg-black/40">
                      <img src={item.url} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-stone-300 italic line-clamp-1 mb-2 font-serif">
                  "{hoveredStateData.tagline}"
                </p>
                <div className="text-[10px] text-amber-400 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Click to explore 4+ cinematic views</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Map Legend */}
          <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-500 inline-block" />
              <span>Hover for preview</span>
              <span className="text-stone-300">·</span>
              <span className="w-3 h-3 rounded bg-amber-700 inline-block" />
              <span>Click to view detailed cultural dossier</span>
            </div>
            <div className="text-stone-500">
              Showing <span className="font-bold text-stone-800">{filteredStates.length}</span> of 36 administrative regions
            </div>
          </div>
        </div>

        {/* Right Column: Direct State Explorer & Quick Cards (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 shadow-sm flex flex-col h-full max-h-[790px]">
          {/* Header & Quick Search Input */}
          <div className="mb-4">
            <h3 className="font-serif text-lg font-bold text-stone-900 mb-1">
              Select State or Union Territory
            </h3>
            <p className="text-xs text-stone-500 mb-3">
              Explore authentic food, dance, clothing, and temples
            </p>

            <div className="relative mb-3">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by state or capital name (e.g. Gujarat, Odisha, odise)..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 text-stone-800 placeholder-stone-400"
              />
            </div>

            {/* Interactive Spotlight Cinematic Preview Deck */}
            {activeSpotlightState && (
              <div className="mb-3 bg-stone-900 rounded-xl overflow-hidden shadow-xs border border-stone-200">
                <CinematicGallery
                  title={`${activeSpotlightState.name} Cinematic Preview`}
                  subtitle={`Capital: ${activeSpotlightState.capital} · ${activeSpotlightState.region} India`}
                  photos={getStateCategoryGallery(activeSpotlightState, 'about')}
                  aspectRatio="video"
                  badge="Spotlight (4 Photos)"
                  onPhotoClick={() => onSelectState(activeSpotlightState)}
                />
                <div className="px-3 py-2 bg-stone-950 flex items-center justify-between text-xs border-t border-stone-800">
                  <span className="text-stone-300 italic truncate max-w-[200px] sm:max-w-xs font-serif text-[11px]">
                    "{activeSpotlightState.tagline}"
                  </span>
                  <button
                    onClick={() => onSelectState(activeSpotlightState)}
                    className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded text-[11px] transition-colors cursor-pointer shrink-0"
                  >
                    Open Cultural Dossier →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Scrollable State List */}
          <div className="overflow-y-auto pr-1 space-y-2 flex-1 scrollbar-thin">
            {filteredStates.map((state) => {
              const isSelected = selectedStateId === state.id;
              const isHovered = hoveredStateId === state.id;

              return (
                <div
                  key={state.id}
                  onClick={() => onSelectState(state)}
                  onMouseEnter={() => setHoveredStateId(state.id)}
                  onMouseLeave={() => setHoveredStateId(null)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                    isSelected
                      ? 'bg-amber-50 border-amber-600 shadow-xs'
                      : isHovered
                      ? 'bg-stone-50 border-stone-300'
                      : 'bg-white border-stone-100 hover:border-stone-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* State Color swatch */}
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shadow-2xs shrink-0"
                      style={{ backgroundColor: state.mapColor }}
                    >
                      {state.id}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                          {state.name}
                        </h4>
                        {state.isUnionTerritory && (
                          <span className="text-[10px] bg-stone-100 text-stone-600 px-1 rounded font-medium">
                            UT
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-stone-500">
                        Capital: <span className="text-stone-700">{state.capital}</span> · {state.region}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-medium text-amber-700 group-hover:underline">
                      Explore →
                    </span>
                  </div>
                </div>
              );
            })}

            {filteredStates.length === 0 && (
              <div className="text-center py-8 text-stone-500 text-xs">
                No states or territories match your search. Try adjusting the filter.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
