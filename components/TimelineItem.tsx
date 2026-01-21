import React from 'react';
import { ActivityType, ItineraryItem } from '../types';
import { 
  Car, 
  Utensils, 
  Camera, 
  BedDouble, 
  Coffee, 
  ParkingCircle, 
  Info,
  MapPin,
  TentTree,
  ChevronRight,
  Map,
  Sparkles
} from 'lucide-react';

interface TimelineItemProps {
  item: ItineraryItem;
  isLast: boolean;
  onItemClick?: (item: ItineraryItem) => void;
}

const getActivityIcon = (type: ActivityType) => {
  switch (type) {
    case ActivityType.Travel: return <Car size={20} />;
    case ActivityType.Food: return <Utensils size={20} />;
    case ActivityType.Sightseeing: return <Camera size={20} />;
    case ActivityType.Hotel: return <BedDouble size={20} />;
    case ActivityType.Rest: return <Coffee size={20} />;
    case ActivityType.Activity: return <TentTree size={20} />;
    default: return <Info size={20} />;
  }
};

const getActivityColor = (type: ActivityType) => {
  switch (type) {
    case ActivityType.Travel: return 'bg-blue-100 text-blue-600 ring-blue-500';
    case ActivityType.Food: return 'bg-orange-100 text-orange-600 ring-orange-500';
    case ActivityType.Sightseeing: return 'bg-emerald-100 text-emerald-600 ring-emerald-500';
    case ActivityType.Hotel: return 'bg-indigo-100 text-indigo-600 ring-indigo-500';
    case ActivityType.Activity: return 'bg-rose-100 text-rose-600 ring-rose-500';
    default: return 'bg-slate-100 text-slate-600 ring-slate-400';
  }
};

export const TimelineItem: React.FC<TimelineItemProps> = ({ item, isLast, onItemClick }) => {
  const isFood = item.type === ActivityType.Food;
  const isAttraction = item.type === ActivityType.Sightseeing || item.type === ActivityType.Activity;
  const isHotel = item.type === ActivityType.Hotel;
  
  const isClickable = (isFood || isAttraction || isHotel) && !!onItemClick;

  return (
    <div className="relative pl-8 pb-8 last:pb-2">
      {/* Connector Line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 bottom-0 w-[2px] bg-slate-200"></div>
      )}

      {/* Icon Node */}
      <div className={`
        absolute left-0 top-1 
        w-10 h-10 rounded-full 
        flex items-center justify-center 
        ring-2 ring-offset-2 ring-offset-gray-50
        shadow-sm z-10
        ${getActivityColor(item.type)}
      `}>
        {getActivityIcon(item.type)}
      </div>

      {/* Content Card */}
      <div 
        onClick={() => isClickable && onItemClick && onItemClick(item)}
        className={`
          bg-white rounded-xl p-4 shadow-sm border border-slate-100 
          transition-all duration-200
          ${isClickable ? 'cursor-pointer hover:shadow-md active:scale-[0.99]' : ''}
          ${isFood ? 'hover:border-orange-200' : ''}
          ${isAttraction ? 'hover:border-emerald-200' : ''}
          ${isHotel ? 'hover:border-indigo-200' : ''}
        `}
      >
        
        <div className="flex justify-between items-start">
          <div className="flex flex-col mb-2 flex-grow">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              {item.time}
            </span>
            <h3 className={`text-lg font-bold leading-tight ${
              isFood ? 'text-orange-900' : 
              isAttraction ? 'text-emerald-900' : 
              isHotel ? 'text-indigo-900' : 'text-slate-800'
            }`}>
              {item.activity}
            </h3>
          </div>
          
          {isClickable && (
            <div className={`
              ${isFood ? 'text-orange-500' : 
                isAttraction ? 'text-emerald-500' : 
                isHotel ? 'text-indigo-500' : 'text-slate-500'} 
              ml-2 mt-1
            `}>
              <ChevronRight size={20} />
            </div>
          )}
        </div>

        {/* Note */}
        {item.note && (
          <div className="text-slate-600 text-sm mb-3 bg-slate-50 p-2 rounded-lg border border-slate-100">
            {item.note}
          </div>
        )}

        {/* Metadata Badges */}
        <div className="space-y-2">
          {item.parking && (
            <div className="flex items-start gap-2 text-xs text-slate-500">
              <ParkingCircle size={14} className="mt-0.5 text-blue-500 shrink-0" />
              <span>
                <span className="font-semibold text-slate-700">停车: </span> 
                {item.parking}
              </span>
            </div>
          )}
          
          {item.backup && (
            <div className="flex items-start gap-2 text-xs text-slate-500">
              <MapPin size={14} className="mt-0.5 text-amber-500 shrink-0" />
              <span>
                <span className="font-semibold text-slate-700">备选: </span> 
                {item.backup}
              </span>
            </div>
          )}
          
          {/* Footer Hints */}
          {isFood && (
            <div className="flex items-center gap-1 text-xs text-orange-600 font-medium mt-2">
              <Utensils size={12} />
              <span>点击查看大众点评详情</span>
            </div>
          )}
          
          {isAttraction && (
            <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium mt-2">
              <Map size={12} />
              <span>点击查看马蜂窝攻略</span>
            </div>
          )}

          {isHotel && (
            <div className="flex items-center gap-1 text-xs text-indigo-600 font-medium mt-2">
              <Sparkles size={12} />
              <span>点击查看周边推荐酒店</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};