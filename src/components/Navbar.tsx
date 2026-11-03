import React, { useState } from 'react';
import { Search, Bookmark, Menu, X, Compass, MapPin, BookOpen, HelpCircle } from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
  onOpenHelp: () => void;
  favoritesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenFavorites,
  onOpenHelp,
  favoritesCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Interactive Map', href: '#interactive-map' },
    { name: 'All States & UTs', href: '#state-directory' },
    { name: 'Heritage Timeline', href: '#historical-timeline' },
    { name: 'Festival Calendar', href: '#festival-calendar' },
    { name: 'Culture Quiz', href: '#cultural-quiz' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-stone-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (1-line clean, no decorative clutter) */}
        <a 
          href="#" 
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-sm"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-700 via-orange-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-900/10 group-hover:scale-105 transition-transform duration-200">
            <Compass className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel text-xl sm:text-2xl font-bold tracking-wider text-stone-900 leading-none">
              BHARAT DARSHAN
            </span>
            <span className="text-[11px] font-sans tracking-widest uppercase text-amber-800 font-semibold mt-1">
              Heritage of India
            </span>
          </div>
        </a>

        {/* Zone 2: 4–5 single-line clean text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-700">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-amber-800 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-amber-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Utility Triggers */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Universal Search trigger */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg border border-stone-200 transition-colors cursor-pointer"
            title="Search states, temples, food, dances..."
            aria-label="Search cultural heritage"
          >
            <Search className="w-4 h-4 text-amber-700" />
            <span className="hidden sm:inline">Search Heritage</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-white text-stone-500 border border-stone-300 rounded shadow-2xs font-mono">
              /
            </kbd>
          </button>

          {/* Help & Cultural Guide */}
          <button
            onClick={onOpenHelp}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-amber-900 bg-amber-100/80 hover:bg-amber-200/90 rounded-lg border border-amber-300/80 transition-all shadow-2xs hover:shadow-xs cursor-pointer group"
            title="BHĀRATA DARSHAN Project Guide & Help"
            aria-label="Open Project Guide & Help"
          >
            <BookOpen className="w-4 h-4 text-amber-700 group-hover:scale-110 transition-transform" />
            <span className="hidden md:inline">Help & Guide</span>
          </button>

          {/* Saved Destinations / Bucket list */}
          <button
            onClick={onOpenFavorites}
            className="relative p-2.5 text-stone-700 hover:text-amber-800 hover:bg-stone-100 rounded-lg border border-stone-200/80 transition-colors cursor-pointer"
            title="Saved Destinations"
            aria-label="View saved destinations"
          >
            <Bookmark className="w-4 h-4" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Primary CTA Button */}
          <a
            href="#interactive-map"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-amber-700 to-orange-600 hover:from-amber-800 hover:to-orange-700 rounded-lg shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Explore Map</span>
          </a>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-700 hover:text-stone-900 rounded-lg hover:bg-stone-100"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-[#FAF7F2] px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-stone-800 hover:bg-amber-50 hover:text-amber-900 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenHelp();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-amber-900 bg-amber-100 rounded-lg border border-amber-300"
            >
              <BookOpen className="w-4 h-4 text-amber-700" />
              <span>Project Help & Cultural Guide</span>
            </button>
            <a
              href="#interactive-map"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-amber-700 rounded-lg"
            >
              <MapPin className="w-4 h-4" />
              <span>Explore Interactive Map</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
