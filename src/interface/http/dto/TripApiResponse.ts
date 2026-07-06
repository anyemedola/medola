import { Pace } from '../../../domain/entities/UserPreferences';

/**
 * The flat JSON contract this HTTP layer serializes Trip/TripPlanResponse into.
 * Mirrored on the frontend at frontend/src/types/api.ts — keep both in sync.
 */
export interface TripApiResponse {
  tripId: string;
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  pace: Pace;
  interests: string[];
  budget: {
    total: { amount: number; currency: string };
    lines: Array<{ category: string; allocated: number; spent: number }>;
  };
  itinerary: Array<{
    day: number;
    date: string;
    city: string;
    base: string;
    summary?: string;
    items: Array<{ time: string; kind: 'EXPERIENCE' | 'TRANSFER'; title: string; note?: string; cost: number; tag?: string }>;
  }>;
  flightOptions: Array<{ id: string; label: 'Cheapest' | 'Fastest' | 'BestValue' }>;
  stayOptions: Array<{ id: string; label: 'Cheapest' | 'Fastest' | 'BestValue' }>;
  routes: Array<{
    id: string;
    label: string;
    totalDurationMinutes: number;
    price: { amount: number; currency: string };
    segments: Array<{ mode: string; line: string; from: string; to: string; durationMinutes: number; detail?: string }>;
  }>;
  warnings: string[];
}
