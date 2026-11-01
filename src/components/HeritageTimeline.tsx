import React, { useState } from 'react';
import { HISTORICAL_ERAS } from '../data/timelineData';
import { Landmark, Clock, ChevronRight, Sparkles } from 'lucide-react';

export const HeritageTimeline: React.FC = () => {
  const [selectedEraIndex, setSelectedEraIndex] = useState(0);

  const era = HISTORICAL_ERAS[selectedEraIndex];

  return (
    <section id="historical-timeline" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
          <Clock className="w-4 h-4 text-amber-600" />
          <span>Epochs of Bharat</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-stone-900 tracking-wide mb-3">
          CHRONOLOGY OF INDIAN CIVILIZATION
        </h2>
        <p className="font-serif italic text-stone-600 text-sm sm:text-base">
          From the planned brick streets of Harappa to the living democratic republic of today.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Timeline Era Horizontal / Vertical Navigator (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 px-3 py-2">
            Historical Epochs
          </h3>
          <div className="space-y-1">
            {HISTORICAL_ERAS.map((item, idx) => {
              const isSelected = selectedEraIndex === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedEraIndex(idx)}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-amber-800 text-white shadow-xs font-semibold'
                      : 'hover:bg-stone-100 text-stone-700'
                  }`}
                >
                  <div>
                    <div className="text-xs font-mono opacity-80">{item.era}</div>
                    <div className="text-sm font-serif">{item.title}</div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-amber-200' : 'text-stone-400'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Era Deep-Dive Card (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-stone-200 pb-4">
            <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
              {era.era} · {era.timePeriod}
            </span>
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-stone-900 mt-3">
              {era.title}
            </h3>
          </div>

          <p className="text-base text-stone-700 leading-relaxed font-sans first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-amber-800">
            {era.summary}
          </p>

          {/* Key Dynasties & Leaders */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
              Key Dynasties & Ruling Lineages:
            </h4>
            <div className="flex flex-wrap gap-2">
              {era.keyDynasties.map((dyn, i) => (
                <span key={i} className="px-3 py-1 bg-white text-xs font-medium text-stone-800 rounded-md border border-stone-200 shadow-2xs">
                  {dyn}
                </span>
              ))}
            </div>
          </div>

          {/* Cultural Milestones */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-amber-950 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-700" />
              <span>Cultural & Scientific Milestones</span>
            </h4>
            <ul className="space-y-2 text-sm text-stone-700">
              {era.culturalMilestones.map((mile, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">·</span>
                  <span>{mile}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Monuments from this era */}
          <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200/60">
            <h4 className="font-serif font-bold text-sm text-amber-950 mb-2 flex items-center gap-2">
              <Landmark className="w-4 h-4 text-amber-700" />
              <span>Surviving Architectural Landmarks</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {era.monumentExamples.map((mon, i) => (
                <span key={i} className="px-3 py-1 bg-white text-xs font-medium text-amber-950 rounded-md border border-amber-200 shadow-2xs">
                  {mon}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
