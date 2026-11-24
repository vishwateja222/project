import React, { useState, useMemo } from 'react';
import { StateData, IndianRegion } from '../types/culture';
import { INDIA_MAP_PATHS, INDIA_MAP_VIEWBOX } from '../data/mapPaths';
import { ALL_STATES_AND_UTS, getStateById, STATE_ALIASES } from '../data/indiaData';
import {
  DESTINATIONS_DATABASE,
  DestinationItem,
  getDirectionsUrl
} from '../data/destinationsDatabase';
import {
  MAP_MARKERS_DATABASE,
  MapMarkerItem,
  MarkerCategoryType
} from '../data/mapMarkersData';
import {
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MapPin,
  Sparkles,
  Compass,
  Landmark,
  Navigation,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Layers,
  X,
  Utensils,
  Calendar,
  Eye,
  Check
} from 'lucide-react';
import { getStateCategoryGallery } from '../data/categoryGalleries';

interface IndiaMapProps {
  onSelectState: (state: StateData, tab?: 'about' | 'climate' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' | 'art') => void;
  selectedStateId?: string;
  onSelectDestination?: (dest: DestinationItem) => void;
  highlightedDestinationId?: string | null;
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

export const IndiaMap: React.FC<IndiaMapProps> = ({
  onSelectState,
  selectedStateId,
  onSelectDestination,
  highlightedDestinationId
}) => {
  const [mapMode, setMapMode] = useState<'destinations' | 'states'>('destinations');
  const [hoveredStateId, setHoveredStateId] = useState<string | null>(null);
  const [hoveredDestId, setHoveredDestId] = useState<string | null>(null);
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);
  const [selectedDestId, setSelectedDestId] = useState<string | null>(highlightedDestinationId || 'taj-mahal');
  const [selectedRegion, setSelectedRegion] = useState<'All' | IndianRegion>('All');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [searchFilter, setSearchFilter] = useState('');

  // 4 Colour-Coded Markers Visibility State: All 4 active by default!
  const [visibleMarkerCategories, setVisibleMarkerCategories] = useState<Set<MarkerCategoryType>>(
    new Set<MarkerCategoryType>(['historical', 'food', 'festival', 'temple'])
  );

  // Active Marker Popup on click
  const [activeMarkerPopup, setActiveMarkerPopup] = useState<MapMarkerItem | null>(null);

  // Keep selectedDestId synced with external highlightedDestinationId if provided
  React.useEffect(() => {
    if (highlightedDestinationId) {
      setSelectedDestId(highlightedDestinationId);
      setMapMode('destinations');
    }
  }, [highlightedDestinationId]);

  const hoveredStateData = useMemo(() => {
    if (!hoveredStateId) return null;
    return getStateById(hoveredStateId);
  }, [hoveredStateId]);

  // Currently active destination for spotlight panel
  const activeSpotlightDest = useMemo(() => {
    if (hoveredDestId) {
      const found = DESTINATIONS_DATABASE.find((d) => d.id === hoveredDestId);
      if (found) return found;
    }
    if (selectedDestId) {
      const found = DESTINATIONS_DATABASE.find((d) => d.id === selectedDestId);
      if (found) return found;
    }
    return DESTINATIONS_DATABASE[0];
  }, [hoveredDestId, selectedDestId]);

  // Filtered list of states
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

  // Filtered list of destinations
  const filteredDestinations = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return DESTINATIONS_DATABASE.filter((dest) => {
      const stateObj = getStateById(dest.stateId);
      const matchesRegion =
        selectedRegion === 'All' ? true : stateObj && stateObj.region === selectedRegion;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        (dest.nativeName && dest.nativeName.toLowerCase().includes(q)) ||
        dest.location.toLowerCase().includes(q) ||
        dest.stateName.toLowerCase().includes(q) ||
        dest.category.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [selectedRegion, searchFilter]);

  // Filtered list of 4 Colour-Coded Markers
  const filteredMarkers = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return MAP_MARKERS_DATABASE.filter((m) => {
      const matchesCategory = visibleMarkerCategories.has(m.category);
      const stateObj = getStateById(m.stateId);
      const matchesRegion =
        selectedRegion === 'All' ? true : stateObj && stateObj.region === selectedRegion;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.stateName.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.categoryLabel.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q);
      return matchesCategory && matchesRegion && matchesQuery;
    });
  }, [visibleMarkerCategories, selectedRegion, searchFilter]);

  // Category Toggle Handler for Legend
  const toggleMarkerCategory = (category: MarkerCategoryType) => {
    setVisibleMarkerCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        if (next.size > 1) {
          next.delete(category);
        } else {
          // If only 1 remains, re-enable all 4 to prevent empty map
          return new Set<MarkerCategoryType>(['historical', 'food', 'festival', 'temple']);
        }
      } else {
        next.add(category);
      }
      return next;
    });
  };

  const enableAllMarkerCategories = () => {
    setVisibleMarkerCategories(new Set<MarkerCategoryType>(['historical', 'food', 'festival', 'temple']));
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

  const handleDestinationClick = (dest: DestinationItem) => {
    setSelectedDestId(dest.id);
    if (onSelectDestination) {
      onSelectDestination(dest);
    }
  };

  const handleMarkerClick = (marker: MapMarkerItem) => {
    setActiveMarkerPopup(marker);
    setHoveredStateId(marker.stateId);
  };

  const handleExploreMarker = (marker: MapMarkerItem) => {
    const state = getStateById(marker.stateId);
    if (state) {
      onSelectState(state, marker.exploreTabTarget || 'about');
    }
  };

  const handleOpenGoogleDirections = (dest: DestinationItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const url = getDirectionsUrl(dest);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleOpenMarkerDirections = (marker: MapMarkerItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const q = encodeURIComponent(`${marker.name}, ${marker.location}`);
    const url = `https://www.google.com/maps/search/?api=1&query=${q}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="interactive-map" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800 mb-3">
          <Compass className="w-4 h-4 text-amber-600" />
          <span>Interactive Geographical Map & Exploration System</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 tracking-wide mb-4">
          EXPLORE INDIA – MONUMENTS, SACRED SITES & HERITAGE
        </h2>
        <p className="font-serif text-base sm:text-lg text-stone-600 italic">
          "Click on colour-coded markers or select any state to uncover sacred temples, traditional food, vibrant festivals, and tourist wonders with live GPS directions."
        </p>

        {/* Mode Switcher */}
        <div className="inline-flex items-center p-1.5 rounded-xl bg-stone-200/80 border border-stone-300 mt-6 shadow-inner">
          <button
            onClick={() => setMapMode('destinations')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              mapMode === 'destinations'
                ? 'bg-amber-700 text-white shadow-md'
                : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100'
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span>4 Colour-Coded Markers & Places ({MAP_MARKERS_DATABASE.length})</span>
          </button>

          <button
            onClick={() => setMapMode('states')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              mapMode === 'states'
                ? 'bg-amber-700 text-white shadow-md'
                : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All 36 States & Union Territories</span>
          </button>
        </div>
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
        <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 shadow-sm relative overflow-hidden flex flex-col">
          {/* Top Floating Control Bar */}
          <div className="flex items-center justify-between gap-4 mb-3 z-10 relative">
            <div className="flex items-center gap-2 text-xs text-stone-600 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span>
                {mapMode === 'destinations'
                  ? `Showing ${filteredMarkers.length} Active Colour-Coded Markers`
                  : 'Interactive 28 States & 8 Union Territories'}
              </span>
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
                <filter id="pin-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#b45309" floodOpacity="0.5" />
                </filter>
                <filter id="marker-glow-red" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#ef4444" floodOpacity="0.6" />
                </filter>
                <filter id="marker-glow-yellow" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#eab308" floodOpacity="0.6" />
                </filter>
                <filter id="marker-glow-green" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#22c55e" floodOpacity="0.6" />
                </filter>
                <filter id="marker-glow-white" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#ffffff" floodOpacity="0.8" />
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
                const isSelected =
                  selectedStateId === item.id ||
                  (activeMarkerPopup && activeMarkerPopup.stateId === item.id) ||
                  (activeSpotlightDest && activeSpotlightDest.stateId === item.id);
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
                        isSelected ? 1 : isHovered ? 0.95 : matchesRegion ? (mapMode === 'destinations' ? 0.55 : 0.75) : 0.2
                      }
                      stroke={isSelected ? '#78350f' : isHovered ? '#ffffff' : '#ffffff'}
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
                    {mapMode === 'states' && (
                      <>
                        <circle
                          cx={item.center[0]}
                          cy={item.center[1]}
                          r={isHovered || isSelected ? 4.5 : 2.5}
                          fill={isSelected ? '#b91c1c' : isHovered ? '#ffffff' : '#334155'}
                          stroke="#ffffff"
                          strokeWidth={1}
                          pointerEvents="none"
                        />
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
                      </>
                    )}
                  </g>
                );
              })}

              {/* RENDER 4 COLOUR-CODED LOCATION MARKERS (Visible by default!) */}
              {filteredMarkers.map((marker) => {
                const isSelected = activeMarkerPopup?.id === marker.id;
                const isHovered = hoveredMarkerId === marker.id;
                const { x, y } = marker.mapCoordinates;

                // Color-specific filter
                const filterGlow =
                  marker.category === 'historical'
                    ? 'url(#marker-glow-red)'
                    : marker.category === 'food'
                    ? 'url(#marker-glow-yellow)'
                    : marker.category === 'festival'
                    ? 'url(#marker-glow-green)'
                    : 'url(#marker-glow-white)';

                return (
                  <g
                    key={marker.id}
                    className="cursor-pointer group/marker"
                    onMouseEnter={() => {
                      setHoveredMarkerId(marker.id);
                      setHoveredStateId(marker.stateId);
                    }}
                    onMouseLeave={() => {
                      setHoveredMarkerId(null);
                      setHoveredStateId(null);
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMarkerClick(marker);
                    }}
                  >
                    {/* Animated Pulsing Ring when Selected */}
                    {isSelected && (
                      <circle
                        cx={x}
                        cy={y}
                        r="16"
                        fill="none"
                        stroke={marker.color}
                        strokeWidth="2.5"
                        opacity="0.8"
                        className="animate-ping"
                      />
                    )}

                    {/* Outer Glow Halo on Hover / Select */}
                    {(isHovered || isSelected) && (
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 13 : 10}
                        fill={marker.color}
                        opacity={0.3}
                        className="animate-pulse"
                      />
                    )}

                    {/* Main Circular Marker Dot */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 7.5 : isHovered ? 6.5 : 5}
                      fill={marker.color}
                      stroke={marker.color === '#ffffff' ? '#1c1917' : '#ffffff'}
                      strokeWidth={isSelected ? 2.5 : 1.8}
                      filter={isSelected || isHovered ? filterGlow : undefined}
                      className="transition-all duration-150 shadow-md"
                    />

                    {/* Inner Center Pupil */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 2.5 : 1.8}
                      fill={marker.color === '#ffffff' ? '#0f172a' : '#ffffff'}
                      pointerEvents="none"
                    />

                    {/* Interactive Marker Label / Tooltip Flag (on hover or selected) */}
                    {(isHovered || isSelected) && (
                      <g transform={`translate(${x}, ${y - 12})`} pointerEvents="none" className="animate-in fade-in zoom-in-95 duration-100">
                        <rect
                          x={-marker.name.length * 3.2 - 10}
                          y="-16"
                          width={marker.name.length * 6.4 + 20}
                          height="18"
                          rx="4"
                          fill="#0f172a"
                          stroke={marker.color}
                          strokeWidth={1.5}
                          opacity={0.95}
                          filter="drop-shadow(0 2px 4px rgba(0,0,0,0.4))"
                        />
                        <text
                          x="0"
                          y="-4"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="9"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          {marker.name}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* INTERACTIVE MARKER POPUP (DISPLAYED ON MARKER CLICK) */}
            {activeMarkerPopup && (
              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm bg-stone-900/95 text-white p-4 rounded-2xl shadow-2xl border border-amber-500/50 backdrop-blur-md z-30 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 shadow-xs"
                      style={{
                        backgroundColor: activeMarkerPopup.color,
                        border: activeMarkerPopup.color === '#ffffff' ? '1px solid #94a3b8' : 'none'
                      }}
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                      {activeMarkerPopup.categoryLabel}
                    </span>
                  </div>

                  <button
                    onClick={() => setActiveMarkerPopup(null)}
                    className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close popup"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Marker Image */}
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-3 bg-black/40 border border-white/10 group">
                  <img
                    src={activeMarkerPopup.imageUrl}
                    alt={activeMarkerPopup.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2 left-2 right-2">
                    <span className="text-[10px] font-semibold bg-black/75 backdrop-blur-sm text-stone-200 px-2 py-0.5 rounded border border-white/20">
                      {activeMarkerPopup.badge}
                    </span>
                  </div>
                </div>

                {/* Title & Location */}
                <h4 className="font-serif font-bold text-base text-amber-100 mb-1 leading-snug">
                  {activeMarkerPopup.name}
                </h4>
                <div className="text-xs text-stone-400 flex items-center gap-1.5 mb-2.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="font-medium text-stone-300">{activeMarkerPopup.location}</span>
                  <span>·</span>
                  <span className="text-amber-400">{activeMarkerPopup.stateName}</span>
                </div>

                {/* Description */}
                <p className="text-xs text-stone-300 line-clamp-3 mb-3.5 leading-relaxed font-sans">
                  {activeMarkerPopup.description}
                </p>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-stone-800">
                  <button
                    onClick={() => handleExploreMarker(activeMarkerPopup)}
                    className="flex-1 py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <span>EXPLORE MORE</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => handleOpenMarkerDirections(activeMarkerPopup, e)}
                    className="py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    title="Get Directions on Google Maps"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>DIRECTIONS</span>
                  </button>
                </div>
              </div>
            )}

            {/* Hover Tooltip Float Overlay for State (in states mode) */}
            {mapMode === 'states' && hoveredStateData && (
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
                  <span>Click to explore 8 verified categories</span>
                </div>
              </div>
            )}
          </div>

          {/* ========================================================================= */}
          {/* PERMANENT INTERACTIVE MAP LEGEND (4 COLOUR-CODED CATEGORIES)               */}
          {/* ========================================================================= */}
          <div className="mt-4 p-3.5 sm:p-4 bg-stone-900 text-stone-200 rounded-xl border border-stone-800 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>INTERACTIVE MAP LEGEND — 4 COLOUR-CODED CATEGORIES</span>
                </h4>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  All 4 categories active by default. Click any category to show/hide its markers on the map:
                </p>
              </div>

              {visibleMarkerCategories.size < 4 && (
                <button
                  onClick={enableAllMarkerCategories}
                  className="text-[11px] font-semibold text-amber-300 hover:text-white bg-amber-950/80 hover:bg-amber-900 px-2.5 py-1 rounded border border-amber-600/40 transition-colors cursor-pointer self-start sm:self-auto"
                >
                  Show All 4 (Reset)
                </button>
              )}
            </div>

            {/* 4 Interactive Buttons with Color Dots */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {/* 1. 🔴 Famous Historical Places */}
              <button
                onClick={() => toggleMarkerCategory('historical')}
                className={`p-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  visibleMarkerCategories.has('historical')
                    ? 'bg-stone-800/90 border-red-500/60 text-white shadow-xs'
                    : 'bg-stone-950/50 border-stone-800 text-stone-500 hover:text-stone-300'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-500 ring-2 ring-red-400/40 shrink-0" />
                  <span className="font-semibold truncate">Historical Places</span>
                </div>
                {visibleMarkerCategories.has('historical') && (
                  <Check className="w-3.5 h-3.5 text-red-400 shrink-0" />
                )}
              </button>

              {/* 2. 🟡 Famous Food */}
              <button
                onClick={() => toggleMarkerCategory('food')}
                className={`p-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  visibleMarkerCategories.has('food')
                    ? 'bg-stone-800/90 border-yellow-500/60 text-white shadow-xs'
                    : 'bg-stone-950/50 border-stone-800 text-stone-500 hover:text-stone-300'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-3.5 h-3.5 rounded-full bg-yellow-400 ring-2 ring-yellow-400/40 shrink-0" />
                  <span className="font-semibold truncate">Famous Food</span>
                </div>
                {visibleMarkerCategories.has('food') && (
                  <Check className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                )}
              </button>

              {/* 3. 🟢 Festivals and Culture */}
              <button
                onClick={() => toggleMarkerCategory('festival')}
                className={`p-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  visibleMarkerCategories.has('festival')
                    ? 'bg-stone-800/90 border-emerald-500/60 text-white shadow-xs'
                    : 'bg-stone-950/50 border-stone-800 text-stone-500 hover:text-stone-300'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-emerald-400/40 shrink-0" />
                  <span className="font-semibold truncate">Festivals & Culture</span>
                </div>
                {visibleMarkerCategories.has('festival') && (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                )}
              </button>

              {/* 4. ⚪ Famous Temples */}
              <button
                onClick={() => toggleMarkerCategory('temple')}
                className={`p-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  visibleMarkerCategories.has('temple')
                    ? 'bg-stone-800/90 border-stone-300 text-white shadow-xs'
                    : 'bg-stone-950/50 border-stone-800 text-stone-500 hover:text-stone-300'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-3.5 h-3.5 rounded-full bg-white ring-2 ring-stone-300 shrink-0" />
                  <span className="font-semibold truncate">Famous Temples</span>
                </div>
                {visibleMarkerCategories.has('temple') && (
                  <Check className="w-3.5 h-3.5 text-stone-200 shrink-0" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Intelligent Explorer Deck (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 shadow-sm flex flex-col h-full max-h-[860px]">
          {/* Header & Smart Search Input */}
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                {mapMode === 'destinations' ? 'Destination & Monument Finder' : 'Select State or Territory'}
              </h3>
              <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                {mapMode === 'destinations' ? `${filteredMarkers.length} Markers` : `${filteredStates.length} States`}
              </span>
            </div>
            <p className="text-xs text-stone-500 mb-3">
              Search by monument, food, festival, state, or location (e.g. Tirupati, Hampi, Biryani, Onam, Varanasi)
            </p>

            <div className="relative mb-3">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={
                  mapMode === 'destinations'
                    ? 'Search temples, food, festivals (e.g. Tirupati, Biryani, Pongal)...'
                    : 'Search states (e.g. Karnataka, Gujarat, Odisha)...'
                }
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 text-stone-800 placeholder-stone-400"
              />
            </div>

            {/* SPOTLIGHT DECK: ACTIVE DESTINATION SPOTLIGHT WITH "GET DIRECTIONS" */}
            {activeSpotlightDest && (
              <div className="mb-4 bg-stone-900 rounded-xl overflow-hidden shadow-md border border-stone-800 text-white">
                <div className="relative aspect-[16/10] overflow-hidden group">
                  <img
                    src={activeSpotlightDest.photos[0].url}
                    alt={activeSpotlightDest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  
                  {/* Top Badge */}
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-amber-300 font-semibold border border-amber-500/30 text-[10px]">
                      {activeSpotlightDest.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-stone-300 font-mono text-[10px]">
                      {activeSpotlightDest.photos.length} Cinematic Views
                    </span>
                  </div>

                  {/* Bottom Title & Tagline */}
                  <div className="absolute bottom-2.5 inset-x-3 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-amber-400 text-xs">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-semibold">{activeSpotlightDest.location}</span>
                    </div>
                    <h4 className="font-cinzel font-bold text-base sm:text-lg text-white">
                      {activeSpotlightDest.name}
                    </h4>
                  </div>
                </div>

                {/* Bottom Actions Bar */}
                <div className="p-3 bg-stone-950 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 border-t border-stone-800">
                  <p className="text-xs text-stone-300 line-clamp-1 italic font-serif">
                    "{activeSpotlightDest.tagline}"
                  </p>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleDestinationClick(activeSpotlightDest)}
                      className="flex-1 sm:flex-none px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer text-center"
                    >
                      Dossier & 8+ Photos →
                    </button>

                    <button
                      onClick={(e) => handleOpenGoogleDirections(activeSpotlightDest, e)}
                      className="flex-1 sm:flex-none px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                    >
                      <Navigation className="w-3 h-3 fill-current" />
                      <span>DIRECTIONS</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Scrollable List: Markers / Destinations or States */}
          <div className="overflow-y-auto pr-1 space-y-2 flex-1 scrollbar-thin">
            {mapMode === 'destinations' ? (
              filteredMarkers.map((marker) => {
                const isSelected = activeMarkerPopup?.id === marker.id;
                const isHovered = hoveredMarkerId === marker.id;

                return (
                  <div
                    key={marker.id}
                    onClick={() => handleMarkerClick(marker)}
                    onMouseEnter={() => {
                      setHoveredMarkerId(marker.id);
                      setHoveredStateId(marker.stateId);
                    }}
                    onMouseLeave={() => {
                      setHoveredMarkerId(null);
                      setHoveredStateId(null);
                    }}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                      isSelected
                        ? 'bg-amber-50 border-amber-600 shadow-xs'
                        : isHovered
                        ? 'bg-stone-50 border-stone-300'
                        : 'bg-white border-stone-100 hover:border-stone-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {/* Photo Thumbnail */}
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-900 shrink-0 border border-stone-200 shadow-2xs relative">
                        <img
                          src={marker.imageUrl}
                          alt={marker.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Dot indicator */}
                        <span
                          className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border border-white"
                          style={{ backgroundColor: marker.color }}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-bold text-stone-900 group-hover:text-amber-800 transition-colors truncate">
                            {marker.name}
                          </h4>
                        </div>
                        <div className="text-xs text-stone-500 truncate">
                          {marker.location} · <span className="text-amber-800 font-medium">{marker.categoryLabel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={(e) => handleOpenMarkerDirections(marker, e)}
                        className="p-1.5 rounded-lg bg-stone-100 hover:bg-amber-100 text-stone-700 hover:text-amber-900 transition-colors cursor-pointer"
                        title="Get Directions on Google Maps"
                        aria-label="Get Directions on Google Maps"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                      </button>

                      <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-amber-800 transition-colors" />
                    </div>
                  </div>
                );
              })
            ) : (
              filteredStates.map((state) => {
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
              })
            )}

            {filteredMarkers.length === 0 && mapMode === 'destinations' && (
              <div className="text-center py-8 text-stone-500 text-xs">
                No markers match "{searchFilter}". Try searching for Tirupati, Meenakshi, Biryani, or Hampi.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
