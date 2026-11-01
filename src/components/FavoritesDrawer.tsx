import React from 'react';
import { StateData } from '../types/culture';
import { getStateById } from '../data/indiaData';
import { X, Trash2, ArrowRight, Bookmark, MapPin } from 'lucide-react';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedStateIds: string[];
  onRemoveBookmark: (stateId: string) => void;
  onSelectState: (state: StateData) => void;
  onClearAll: () => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  savedStateIds,
  onRemoveBookmark,
  onSelectState,
  onClearAll,
}) => {
  if (!isOpen) return null;

  const savedStates = savedStateIds
    .map((id) => getStateById(id))
    .filter((s): s is StateData => !!s);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/70 backdrop-blur-xs flex justify-end animate-in fade-in duration-150">
      <div 
        className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-stone-200 flex flex-col text-stone-900 animate-in slide-in-from-right duration-200"
        role="dialog"
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-700 fill-amber-700" />
            <h2 className="font-serif font-bold text-lg text-stone-900">
              Saved Destinations ({savedStates.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-500 hover:text-stone-800 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedStates.length > 0 ? (
            savedStates.map((state) => (
              <div
                key={state.id}
                className="p-4 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-2 group hover:border-amber-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div 
                      className="w-7 h-7 rounded-md text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs"
                      style={{ backgroundColor: state.mapColor }}
                    >
                      {state.id}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-base text-stone-900 group-hover:text-amber-800 transition-colors">
                        {state.name}
                      </h4>
                      <div className="text-xs text-stone-500">
                        Capital: {state.capital} · {state.region}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveBookmark(state.id)}
                    className="text-stone-400 hover:text-rose-600 p-1 rounded transition-colors cursor-pointer"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-stone-600 line-clamp-1 italic font-serif">
                  "{state.tagline}"
                </p>

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-500">{state.places.length} Heritage Sites</span>
                  <button
                    onClick={() => {
                      onClose();
                      onSelectState(state);
                    }}
                    className="font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 px-4 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-base text-stone-800">
                Your Cultural Bucket List is Empty
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
                Click the bookmark icon on any state dossier or interactive map card to save your favorite destinations for your next journey.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        {savedStates.length > 0 && (
          <div className="p-4 border-t border-stone-200 bg-white flex items-center justify-between">
            <button
              onClick={onClearAll}
              className="text-xs text-stone-500 hover:text-rose-600 transition-colors cursor-pointer"
            >
              Clear All Saved
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
