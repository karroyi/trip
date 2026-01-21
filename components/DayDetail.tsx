import React, { useEffect, useState } from 'react';
import { DayPlan, ItineraryItem } from '../types';
import { TimelineItem } from './TimelineItem';
import { ItineraryMap } from './ItineraryMap';

interface DayDetailProps {
  day: DayPlan;
  onItemClick: (item: ItineraryItem) => void;
}

export const DayDetail: React.FC<DayDetailProps> = ({ day, onItemClick }) => {
  const [animate, setAnimate] = useState(false);

  // Simple animation reset when day changes
  useEffect(() => {
    setAnimate(false);
    const timer = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(timer);
  }, [day.day]);

  return (
    <div className={`px-4 pt-6 pb-20 transition-opacity duration-300 ${animate ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Day Header Info */}
      <div className="mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-5 text-white shadow-lg shadow-blue-200">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1 opacity-90">
              <span className="text-xs font-bold uppercase tracking-widest border border-white/30 rounded px-1.5 py-0.5">
                Day {day.day}
              </span>
              <span className="text-sm font-medium">{day.date}</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">{day.title}</h2>
            <p className="text-sm text-blue-100 leading-relaxed flex items-center gap-1">
              {day.description}
            </p>
          </div>
          <div className="text-4xl filter drop-shadow-md">
            {day.icon}
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className="mb-8">
        <ItineraryMap items={day.items} />
      </div>

      {/* Timeline */}
      <div className="relative mt-2">
        {day.items.map((item, index) => (
          <TimelineItem 
            key={item.id} 
            item={item} 
            isLast={index === day.items.length - 1} 
            onItemClick={onItemClick}
          />
        ))}
      </div>
      
      {/* End of Day Marker */}
      <div className="flex items-center justify-center gap-2 mt-8 text-slate-400 text-sm">
        <span className="h-[1px] w-12 bg-slate-200"></span>
        <span>Day {day.day} Ends</span>
        <span className="h-[1px] w-12 bg-slate-200"></span>
      </div>
    </div>
  );
};