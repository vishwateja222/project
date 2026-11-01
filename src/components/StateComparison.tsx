import React, { useState } from 'react';
import { StateData } from '../types/culture';
import { ALL_STATES_AND_UTS } from '../data/indiaData';
import { X, ArrowRightLeft, Sparkles, Utensils, Shirt, Music, Landmark } from 'lucide-react';

interface StateComparisonProps {
  initialStateA: StateData | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectStateDetails: (state: StateData) => void;
}

export const StateComparison: React.FC<StateComparisonProps> = ({
  initialStateA,
  isOpen,
  onClose,
  onSelectStateDetails,
}) => {
  const [stateAId, setStateAId] = useState<string>(initialStateA?.id || 'KA');
  const [stateBId, setStateBId] = useState<string>('RJ');

  // Update when prop changes
  React.useEffect(() => {
    if (initialStateA) {
      setStateAId(initialStateA.id);
      if (initialStateA.id === stateBId) {
        // pick a different default for B
        setStateBId(initialStateA.id === 'TN' ? 'RJ' : 'TN');
      }
    }
  }, [initialStateA]);

  if (!isOpen) return null;

  const stateA = ALL_STATES_AND_UTS.find((s) => s.id === stateAId) || ALL_STATES_AND_UTS[0];
  const stateB = ALL_STATES_AND_UTS.find((s) => s.id === stateBId) || ALL_STATES_AND_UTS[1];

  const handleSwap = () => {
    const temp = stateAId;
    setStateAId(stateBId);
    setStateBId(temp);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div 
        className="bg-[#FAF7F2] w-full max-w-5xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh] text-stone-900"
        role="dialog"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-stone-900 to-amber-950 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-600/30 rounded-lg text-amber-300">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel text-xl sm:text-2xl font-bold">
                State Heritage Comparison
              </h2>
              <p className="text-xs text-amber-200/80 font-serif">
                Compare culture, cuisine, dances, and monuments side by side
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close Comparison"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* State Selectors */}
        <div className="p-6 bg-white border-b border-stone-200 grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
          <div className="md:col-span-5 space-y-1">
            <label className="text-xs font-semibold text-stone-500 uppercase">First State / UT</label>
            <select
              value={stateAId}
              onChange={(e) => setStateAId(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              {ALL_STATES_AND_UTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.capital})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <button
              onClick={handleSwap}
              className="p-2.5 rounded-full bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 transition-colors cursor-pointer"
              title="Swap states"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="md:col-span-5 space-y-1">
            <label className="text-xs font-semibold text-stone-500 uppercase">Second State / UT</label>
            <select
              value={stateBId}
              onChange={(e) => setStateBId(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              {ALL_STATES_AND_UTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.capital})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison Data Grid */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Row 1: Basic Identifiers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">{stateA.region}</span>
                <span className="text-xs bg-stone-100 px-2 py-0.5 rounded text-stone-600 font-mono font-bold">{stateA.id}</span>
              </div>
              <h3 className="font-cinzel text-2xl font-bold text-stone-900">{stateA.name}</h3>
              <p className="font-serif italic text-sm text-stone-600">"{stateA.tagline}"</p>
              <div className="text-xs text-stone-600 pt-2 border-t border-stone-100 space-y-1">
                <div><strong>Capital:</strong> {stateA.capital}</div>
                <div><strong>Official Language:</strong> {stateA.about.officialLanguage}</div>
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700">{stateB.region}</span>
                <span className="text-xs bg-stone-100 px-2 py-0.5 rounded text-stone-600 font-mono font-bold">{stateB.id}</span>
              </div>
              <h3 className="font-cinzel text-2xl font-bold text-stone-900">{stateB.name}</h3>
              <p className="font-serif italic text-sm text-stone-600">"{stateB.tagline}"</p>
              <div className="text-xs text-stone-600 pt-2 border-t border-stone-100 space-y-1">
                <div><strong>Capital:</strong> {stateB.capital}</div>
                <div><strong>Official Language:</strong> {stateB.about.officialLanguage}</div>
              </div>
            </div>
          </div>

          {/* Row 2: Traditional Cuisines */}
          <div className="p-5 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-4">
            <h4 className="font-serif font-bold text-base text-amber-900 flex items-center gap-2">
              <Utensils className="w-4 h-4 text-amber-700" />
              <span>Iconic Regional Cuisines</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-500 uppercase">{stateA.name} Dishes:</div>
                <ul className="text-sm text-stone-800 space-y-1">
                  {stateA.food.map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 font-bold">·</span>
                      <span><strong>{f.name}:</strong> {f.description}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-500 uppercase">{stateB.name} Dishes:</div>
                <ul className="text-sm text-stone-800 space-y-1">
                  {stateB.food.map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 font-bold">·</span>
                      <span><strong>{f.name}:</strong> {f.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Row 3: Dance & Music */}
          <div className="p-5 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-4">
            <h4 className="font-serif font-bold text-base text-amber-900 flex items-center gap-2">
              <Music className="w-4 h-4 text-amber-700" />
              <span>Dance & Musical Traditions</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-500 uppercase">{stateA.name} Highlight Dance:</div>
                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <h5 className="font-serif font-bold text-amber-900">{stateA.danceMusic.highlightDance.name}</h5>
                  <p className="text-xs text-stone-700 mt-1">{stateA.danceMusic.highlightDance.description}</p>
                </div>
                <div className="text-xs text-stone-600">
                  <strong>Instruments:</strong> {stateA.danceMusic.instruments.join(', ')}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-500 uppercase">{stateB.name} Highlight Dance:</div>
                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <h5 className="font-serif font-bold text-amber-900">{stateB.danceMusic.highlightDance.name}</h5>
                  <p className="text-xs text-stone-700 mt-1">{stateB.danceMusic.highlightDance.description}</p>
                </div>
                <div className="text-xs text-stone-600">
                  <strong>Instruments:</strong> {stateB.danceMusic.instruments.join(', ')}
                </div>
              </div>
            </div>
          </div>

          {/* Row 4: Historical Monuments & UNESCO Sites */}
          <div className="p-5 bg-white rounded-xl border border-stone-200 shadow-2xs space-y-4">
            <h4 className="font-serif font-bold text-base text-amber-900 flex items-center gap-2">
              <Landmark className="w-4 h-4 text-amber-700" />
              <span>Monuments & Heritage Sites</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-500 uppercase">{stateA.name} Monuments:</div>
                {stateA.places.map((p, i) => (
                  <div key={i} className="p-2.5 bg-stone-50 rounded-lg border border-stone-200 text-xs">
                    <div className="font-bold text-stone-900 flex items-center justify-between">
                      <span>{p.name}</span>
                      {p.isUnesco && <span className="text-[9px] bg-amber-700 text-white px-1.5 py-0.5 rounded font-bold uppercase">UNESCO</span>}
                    </div>
                    <div className="text-stone-600 mt-0.5">{p.location} · {p.architecturalStyle}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-500 uppercase">{stateB.name} Monuments:</div>
                {stateB.places.map((p, i) => (
                  <div key={i} className="p-2.5 bg-stone-50 rounded-lg border border-stone-200 text-xs">
                    <div className="font-bold text-stone-900 flex items-center justify-between">
                      <span>{p.name}</span>
                      {p.isUnesco && <span className="text-[9px] bg-amber-700 text-white px-1.5 py-0.5 rounded font-bold uppercase">UNESCO</span>}
                    </div>
                    <div className="text-stone-600 mt-0.5">{p.location} · {p.architecturalStyle}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="px-6 py-4 bg-stone-100 border-t border-stone-200 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              onClose();
              onSelectStateDetails(stateA);
            }}
            className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Open Full {stateA.name} Dossier →
          </button>

          <button
            onClick={() => {
              onClose();
              onSelectStateDetails(stateB);
            }}
            className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
          >
            Open Full {stateB.name} Dossier →
          </button>
        </div>
      </div>
    </div>
  );
};
