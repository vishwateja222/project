import React, { useState, useEffect } from 'react';
import { StateData } from './types/culture';
import { ALL_STATES_AND_UTS, getStateById } from './data/indiaData';
import { Navbar } from './components/Navbar';
import { HeroSlideshow } from './components/HeroSlideshow';
import { IndiaMap } from './components/IndiaMap';
import { StateModal } from './components/StateModal';
import { StateComparison } from './components/StateComparison';
import { FestivalCalendar } from './components/FestivalCalendar';
import { HeritageTimeline } from './components/HeritageTimeline';
import { CulturalQuiz } from './components/CulturalQuiz';
import { ImageGallery } from './components/ImageGallery';
import { SearchModal } from './components/SearchModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { HelpModal } from './components/HelpModal';
import { DestinationModal } from './components/DestinationModal';
import { Footer } from './components/Footer';
import { DestinationItem } from './data/destinationsDatabase';

export default function App() {
  const [selectedState, setSelectedState] = useState<StateData | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<DestinationItem | null>(null);
  const [highlightedDestinationId, setHighlightedDestinationId] = useState<string | null>(null);
  const [initialModalTab, setInitialModalTab] = useState<'about' | 'climate' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' | 'art'>('about');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [comparisonStateA, setComparisonStateA] = useState<StateData | null>(null);

  // Favorites stored in localStorage
  const [savedStateIds, setSavedStateIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('bharat_darshan_saved');
      return stored ? JSON.parse(stored) : ['KA', 'RJ', 'UP'];
    } catch {
      return ['KA', 'RJ', 'UP'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('bharat_darshan_saved', JSON.stringify(savedStateIds));
    } catch {
      // storage unavailable
    }
  }, [savedStateIds]);

  const handleToggleBookmark = (stateId: string) => {
    setSavedStateIds((prev) =>
      prev.includes(stateId) ? prev.filter((id) => id !== stateId) : [...prev, stateId]
    );
  };

  const handleRemoveBookmark = (stateId: string) => {
    setSavedStateIds((prev) => prev.filter((id) => id !== stateId));
  };

  const handleClearAllBookmarks = () => {
    setSavedStateIds([]);
  };

  const handleOpenStateModal = (
    state: StateData,
    tab: 'about' | 'climate' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' | 'art' = 'about'
  ) => {
    setSelectedState(state);
    setInitialModalTab(tab);
  };

  const handleStartComparison = (state: StateData) => {
    setComparisonStateA(state);
    setIsComparisonOpen(true);
  };

  const handleScrollToMap = () => {
    const el = document.getElementById('interactive-map');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToCulture = () => {
    const el = document.getElementById('state-directory');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans selection:bg-amber-600 selection:text-white">
      {/* 1. Universal Top Bar */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        favoritesCount={savedStateIds.length}
      />

      {/* 2. Full-Screen Immersive Hero Section with Rotating Monuments */}
      <HeroSlideshow
        onExploreHeritage={handleScrollToMap}
        onDiscoverCulture={handleScrollToCulture}
        onSelectStateById={(id) => {
          const st = getStateById(id);
          if (st) handleOpenStateModal(st, 'places');
        }}
      />

      {/* 3. Interactive Map of India – Centerpiece Feature */}
      <IndiaMap
        onSelectState={(state) => handleOpenStateModal(state, 'about')}
        selectedStateId={selectedState?.id}
        onSelectDestination={(dest) => setSelectedDestination(dest)}
        highlightedDestinationId={highlightedDestinationId}
      />

      {/* 4. Pan-India Festival Calendar */}
      <FestivalCalendar
        onSelectState={(state) => handleOpenStateModal(state, 'festivals')}
      />

      {/* 5. Indian Heritage Image Archive & Gallery */}
      <ImageGallery
        onSelectState={(state) => handleOpenStateModal(state, 'places')}
      />

      {/* 6. Chronology of Indian Civilization (Timeline) */}
      <HeritageTimeline />

      {/* 7. Interactive Cultural Quiz */}
      <CulturalQuiz />

      {/* 8. Comprehensive Heritage Footer with State Directory */}
      <Footer
        onSelectState={(state) => handleOpenStateModal(state, 'about')}
      />

      {/* Modals & Overlays */}

      {/* Detailed State Cultural Dossier Modal */}
      <StateModal
        state={selectedState}
        isOpen={!!selectedState}
        onClose={() => setSelectedState(null)}
        isBookmarked={selectedState ? savedStateIds.includes(selectedState.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onCompareState={handleStartComparison}
        initialTab={initialModalTab}
      />

      {/* Dedicated Destination Dossier Modal (8+ Photos, Directions, Architecture & History) */}
      <DestinationModal
        destination={selectedDestination}
        isOpen={!!selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onSelectState={(stateId) => {
          const st = getStateById(stateId);
          if (st) {
            setSelectedDestination(null);
            handleOpenStateModal(st, 'places');
          }
        }}
      />

      {/* State Comparison Tool */}
      <StateComparison
        initialStateA={comparisonStateA}
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onSelectStateDetails={(st) => handleOpenStateModal(st, 'about')}
      />

      {/* Universal Heritage Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={(state, tabTarget) => {
          const tab = (tabTarget as any) || 'about';
          handleOpenStateModal(state, tab);
        }}
        onSelectDestination={(dest) => setSelectedDestination(dest)}
        onShowDestinationOnMap={(dest) => {
          setHighlightedDestinationId(dest.id);
          handleScrollToMap();
        }}
      />

      {/* Saved Destinations / Bucket List Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        savedStateIds={savedStateIds}
        onRemoveBookmark={handleRemoveBookmark}
        onSelectState={(state) => handleOpenStateModal(state, 'about')}
        onClearAll={handleClearAllBookmarks}
      />

      {/* BHĀRATA DARSHAN Interactive Help & Cultural Guide */}
      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onSelectState={handleOpenStateModal}
        onSelectDestination={(dest) => setSelectedDestination(dest)}
      />
    </div>
  );
}
