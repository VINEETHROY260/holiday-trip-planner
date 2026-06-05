export interface Activity {
  time: string; // "09:00 AM" or "Morning"
  title: string;
  description: string;
  location: string;
  latitude?: number;
  longitude?: number;
  cost?: number; // In INR
}

export interface DayPlan {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Flight {
  airline: string;
  flightNumber: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number; // In INR
  stops: number;
  bookingLink?: string;
}

export interface Hotel {
  name: string;
  address: string;
  rating: number;
  pricePerNight: number; // In INR
  image?: string;
  amenities: string[];
  mapsLink?: string;
  bookingLink?: string;
}

export interface CostBreakdown {
  flights: number;
  hotels: number;
  activities: number;
  food: number;
  transport: number;
  total: number;
  currency: string; // "INR"
}

export interface Itinerary {
  destination: string;
  title: string;
  days: DayPlan[];
  flights: Flight[];
  hotels: Hotel[];
  costs: CostBreakdown;
  recommendations: {
    bestTimeToVisit: string;
    localTransport: string;
    food: string[];
    safetyTips: string[];
  };
}
