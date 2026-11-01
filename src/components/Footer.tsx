import React from 'react';
import { Compass, Heart } from 'lucide-react';
import { StateData } from '../types/culture';
import { ALL_STATES_AND_UTS, STATES_ONLY, UTS_ONLY } from '../data/indiaData';

interface FooterProps {
  onSelectState: (state: StateData) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectState }) => {
  return (
    <footer id="state-directory" className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Brand Lockup & Tagline */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-stone-800">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-600 flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-cinzel text-2xl font-bold tracking-wider text-white">
                BHARAT DARSHAN
              </span>
            </div>
            <p className="font-serif italic text-amber-200/90 text-sm sm:text-base">
              "Every State Has a Story. Every Tradition Has a History."
            </p>
          </div>

          <div className="text-xs text-stone-400 max-w-md leading-relaxed font-sans">
            A comprehensive digital exploration platform honoring the architectural triumphs, classical dances, sacred temples, authentic regional cuisines, and living traditions of India.
          </div>
        </div>

        {/* Complete State & UT Directory Links Grid */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400">
            All 28 Indian States & 8 Union Territories Directory
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
            {ALL_STATES_AND_UTS.map((st) => (
              <button
                key={st.id}
                onClick={() => onSelectState(st)}
                className="text-left py-1 px-1.5 rounded hover:bg-stone-900 hover:text-amber-300 text-stone-400 transition-colors flex items-center justify-between group cursor-pointer"
              >
                <span className="truncate group-hover:underline">{st.name}</span>
                <span className="text-[10px] text-stone-600 group-hover:text-amber-500 font-mono ml-1">
                  {st.id}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Operational / Copyright Strip */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Bharat Darshan. Preserving Indian Cultural Heritage.</span>
          </div>

          <div className="flex items-center gap-1 text-stone-400">
            <span>Crafted with reverence for the timeless spirit of India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
