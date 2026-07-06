/**
 * Wire contract with the Medola backend (src/interface/http in the repo root).
 *
 * IMPORTANT: as of this writing `createServer()` (src/interface/http/server.ts)
 * throws "Not implemented" and most use-cases are still blueprint stubs, so
 * there is no live JSON shape to mirror yet. `TripPlanRequest` below is copied
 * verbatim from `src/application/dto/TripPlanRequest.ts` since that one is a
 * plain, already-finished interface. `TripApiResponse` is the flat contract
 * this frontend expects the HTTP layer to serialize `TripPlanResponse` into —
 * treat it as a proposal for whoever wires up Express/Fastify, not a given.
 */

export type Pace = 'RELAXED' | 'MODERATE' | 'PACKED';

/** Mirrors application/dto/TripPlanRequest.ts exactly. */
export interface TripPlanRequest {
  originLabel: string;
  destinationLabel: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budgetCeiling: number;
  currency: string;
  pace: Pace;
  interests: string[];
}

export interface MoneyDto {
  amount: number;
  currency: string;
}

export interface BudgetLineDto {
  category: 'FLIGHTS' | 'STAYS' | 'FOOD' | 'TRANSPORT' | 'EXPERIENCES';
  allocated: number;
  spent: number;
}

export interface ItineraryItemDto {
  time: string;
  kind: 'EXPERIENCE' | 'TRANSFER';
  title: string;
  note?: string;
  cost: number;
  tag?: string;
}

export interface ItineraryDayDto {
  day: number;
  date: string;
  city: string;
  base: string;
  summary?: string;
  items: ItineraryItemDto[];
}

export interface RouteSegmentDto {
  mode: string;
  line: string;
  from: string;
  to: string;
  durationMinutes: number;
  detail?: string;
}

export interface RouteOptionDto {
  id: string;
  label: string;
  totalDurationMinutes: number;
  price: MoneyDto;
  segments: RouteSegmentDto[];
}

/** The shape this app asks `POST /trips` and `GET /trips/:tripId` to return. */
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
    total: MoneyDto;
    lines: BudgetLineDto[];
  };
  itinerary: ItineraryDayDto[];
  flightOptions: Array<{ id: string; label: 'Cheapest' | 'Fastest' | 'BestValue' }>;
  stayOptions: Array<{ id: string; label: 'Cheapest' | 'Fastest' | 'BestValue' }>;
  routes: RouteOptionDto[];
  warnings: string[];
}
