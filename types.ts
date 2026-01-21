export enum ActivityType {
  Travel = 'TRAVEL',
  Food = 'FOOD',
  Sightseeing = 'SIGHTSEEING',
  Hotel = 'HOTEL',
  Rest = 'REST',
  Activity = 'ACTIVITY'
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface ItineraryItem {
  id: string;
  time: string;
  activity: string;
  type: ActivityType;
  parking?: string;
  backup?: string;
  note?: string;
  location?: Coordinates; // Main activity location
  locationName?: string; // Name for map marker
  parkingLocation?: Coordinates; // Specific parking coordinates
}

export interface DayPlan {
  day: number;
  date: string;
  title: string;
  description: string;
  icon: string; // Emoji
  items: ItineraryItem[];
}