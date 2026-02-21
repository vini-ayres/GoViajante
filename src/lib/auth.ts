// Auth utility - simulates auth state with localStorage on client side
// In production, this would integrate with a real auth provider

export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'premium';
  avatar?: string;
  tripsThisMonth: number;
  joinedAt: string;
}

export interface Trip {
  id: string;
  userId: string;
  title: string;
  destination: string;
  origin: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  status: 'planning' | 'confirmed' | 'ongoing' | 'completed';
  type: string;
  itinerary?: ItineraryDay[];
  createdAt: string;
  coverImage?: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  morning: string;
  afternoon: string;
  evening: string;
  accommodation: string;
  meals: string[];
  estimatedCost: number;
  events?: string[];
}

export const PLAN_LIMITS = {
  free: {
    tripsPerMonth: 2,
    maxDays: 3,
    maxDestinations: 2,
    pdfExport: false,
    financialControl: false,
    realTimeNotifications: false,
    localPromotions: false,
    localEvents: false,
    priceAlerts: false,
    travelHistory: false,
    financialDashboard: false,
    collaborativeMode: false,
    aiConcierge: false,
  },
  premium: {
    tripsPerMonth: Infinity,
    maxDays: Infinity,
    maxDestinations: Infinity,
    pdfExport: true,
    financialControl: true,
    realTimeNotifications: true,
    localPromotions: true,
    localEvents: true,
    priceAlerts: true,
    travelHistory: true,
    financialDashboard: true,
    collaborativeMode: true,
    aiConcierge: true,
  },
};
