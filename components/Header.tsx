import React from 'react';
import { Map, CalendarDays, ClipboardList } from 'lucide-react';

interface HeaderProps {
  currentDayIndex: number;
  totalDays: number;
  onChecklistClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentDayIndex, totalDays, onChecklistClick }) => {
  const progress = ((currentDayIndex + 1) / totalDays) * 100;

  return (
    <div className="bg-white shadow-sm pt-6 pb-2 px-4 sticky top-0 z-20">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <Map size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Family Road Trip</h1>
            <div className="flex items-center text-xs text-slate-500 gap-1">
              <CalendarDays size={12} />
              <span>Feb 18 - Feb 25, 2024</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
            {onChecklistClick && (
                <button 
                    onClick={onChecklistClick}
                    className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                    title="出行清单"
                >
                    <ClipboardList size={20} />
                </button>
            )}
            <div className="text-right">
                <span className="text-sm font-bold text-blue-600">Day {currentDayIndex + 1}</span>
                <span className="text-sm text-slate-400">/{totalDays}</span>
            </div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-500 transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};