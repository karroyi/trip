import React, { useState } from 'react';
import { ITINERARY_DATA } from './data';
import { ItineraryItem, ActivityType } from './types';
import { Header } from './components/Header';
import { DaySelector } from './components/DaySelector';
import { DayDetail } from './components/DayDetail';
import { RestaurantDetail } from './components/RestaurantDetail';
import { SightseeingDetail } from './components/SightseeingDetail';
import { HotelDetail } from './components/HotelDetail';
import { PreparationChecklist } from './components/PreparationChecklist';

const App: React.FC = () => {
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<ItineraryItem | null>(null);
  const [showChecklist, setShowChecklist] = useState(false);

  const currentDay = ITINERARY_DATA[currentDayIndex];

  const handleItemClick = (item: ItineraryItem) => {
    // Enable detail view for Food, Sightseeing, Activity, and Hotel types
    if (item.type === ActivityType.Food || 
        item.type === ActivityType.Sightseeing || 
        item.type === ActivityType.Activity || 
        item.type === ActivityType.Hotel) {
      setSelectedItem(item);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      {/* Mobile container - limited width on desktop */}
      <div className="w-full max-w-md bg-gray-50 min-h-screen relative shadow-2xl">
        
        <Header 
          currentDayIndex={currentDayIndex} 
          totalDays={ITINERARY_DATA.length} 
          onChecklistClick={() => setShowChecklist(true)}
        />
        
        <DaySelector 
          days={ITINERARY_DATA} 
          selectedDayId={currentDayIndex}
          onSelectDay={setCurrentDayIndex}
        />

        <main>
          <DayDetail 
            day={currentDay} 
            onItemClick={handleItemClick}
          />
        </main>
        
        {/* Floating Action Button (Optional) */}
        <div className="fixed bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none md:hidden"></div>

        {/* Modals */}
        {selectedItem && selectedItem.type === ActivityType.Food && (
          <RestaurantDetail 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
          />
        )}

        {selectedItem && (selectedItem.type === ActivityType.Sightseeing || selectedItem.type === ActivityType.Activity) && (
          <SightseeingDetail 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
          />
        )}

        {selectedItem && selectedItem.type === ActivityType.Hotel && (
          <HotelDetail 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
          />
        )}

        {showChecklist && (
          <PreparationChecklist onClose={() => setShowChecklist(false)} />
        )}
      </div>
    </div>
  );
};

export default App;