import React, { useState } from 'react';
import { ALL_STATES_AND_UTS } from '../data/indiaData';
import { Calendar, Sparkles, MapPin } from 'lucide-react';
import { StateData } from '../types/culture';

interface FestivalCalendarProps {
  onSelectState: (state: StateData) => void;
}

const MONTHS = [
  'All Months',
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

export const FestivalCalendar: React.FC<FestivalCalendarProps> = ({ onSelectState }) => {
  const [selectedMonth, setSelectedMonth] = useState('All Months');

  // Collect all festivals across all 36 states/UTs
  const allFestivals = React.useMemo(() => {
    const list: {
      name: string;
      timeOfYear: string;
      description: string;
      culturalImportance: string;
      image?: string;
      state: StateData;
    }[] = [];

    for (const state of ALL_STATES_AND_UTS) {
      for (const fest of state.festivals) {
        list.push({
          ...fest,
          state,
        });
      }
    }
    return list;
  }, []);

  const filteredFestivals = React.useMemo(() => {
    if (selectedMonth === 'All Months') return allFestivals;
    return allFestivals.filter((fest) =>
      fest.timeOfYear.toLowerCase().includes(selectedMonth.toLowerCase())
    );
  }, [allFestivals, selectedMonth]);

  return (
    <section id="festival-calendar" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-800 mb-2">
          <Calendar className="w-4 h-4 text-amber-600" />
          <span>Living Traditions</span>
        </div>
        <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-stone-900 tracking-wide mb-3">
          PAN-INDIA FESTIVAL CALENDAR
        </h2>
        <p className="font-serif italic text-stone-600 text-sm sm:text-base">
          From harvest bonfires to celestial chariot processions, experience India’s joyous seasonal rhythm.
        </p>
      </div>

      {/* Month Filter Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-thin">
        {MONTHS.map((month) => {
          const isActive = selectedMonth === month;
          return (
            <button
              key={month}
              onClick={() => setSelectedMonth(month)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-amber-700 text-white font-semibold shadow-xs'
                  : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
              }`}
            >
              {month}
            </button>
          );
        })}
      </div>

      {/* Festivals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFestivals.slice(0, 15).map((fest, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-stone-200 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group overflow-hidden"
          >
            {fest.image && (
              <div className="h-36 w-[calc(100%+2.5rem)] -mt-5 -mx-5 mb-4 overflow-hidden relative">
                <img
                  src={fest.image}
                  alt={fest.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-amber-300 drop-shadow">
                  Authentic Celebration
                </span>
              </div>
            )}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  {fest.timeOfYear}
                </span>
                <button
                  onClick={() => onSelectState(fest.state)}
                  className="text-xs font-medium text-stone-500 hover:text-amber-800 flex items-center gap-1 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{fest.state.name}</span>
                </button>
              </div>

              <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                {fest.name}
              </h3>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {fest.description}
              </p>
            </div>

            <div className="pt-3 mt-4 border-t border-stone-100 text-xs text-stone-700">
              <strong className="text-amber-900">Significance:</strong> {fest.culturalImportance}
            </div>
          </div>
        ))}
      </div>

      {filteredFestivals.length === 0 && (
        <div className="text-center py-12 text-stone-500 text-sm">
          No festivals recorded specifically for {selectedMonth}. Try selecting 'All Months' to view all celebrations.
        </div>
      )}
    </section>
  );
};
