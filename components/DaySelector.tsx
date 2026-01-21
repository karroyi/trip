import React, { useRef, useEffect } from 'react';
import { DayPlan } from '../types';

interface DaySelectorProps {
  days: DayPlan[];
  selectedDayId: number;
  onSelectDay: (dayIndex: number) => void;
}

export const DaySelector: React.FC<DaySelectorProps> = ({ days, selectedDayId, onSelectDay }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Scroll selected day into view smoothly
  useEffect(() => {
    if (scrollRef.current) {
      const selectedEl = scrollRef.current.children[selectedDayId] as HTMLElement;
      if (selectedEl) {
        selectedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [selectedDayId]);

  return (
    <div className="sticky top-[86px] z-10 bg-gray-50/95 backdrop-blur-sm border-b border-gray-200 py-3">
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto px-4 gap-3 no-scrollbar snap-x"
      >
        {days.map((day, index) => {
          const isSelected = selectedDayId === index;
          return (
            <button
              key={day.day}
              onClick={() => onSelectDay(index)}
              className={`
                flex-shrink-0 snap-center
                flex flex-col items-center justify-center
                w-16 h-20 rounded-2xl transition-all duration-300
                border-2
                ${isSelected 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 scale-105' 
                  : 'bg-white border-transparent text-slate-500 shadow-sm hover:border-blue-200'}
              `}
            >
              <span className={`text-xs font-medium ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                Day {day.day}
              </span>
              <span className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                {day.date}
              </span>
              <span className="text-lg mt-1 leading-none filter drop-shadow-sm">
                {day.icon}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};