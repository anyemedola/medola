/**
 * UI view-model shapes. These mirror the fields the mockup's data.js used —
 * kept flat and presentation-ready so pages don't reach into domain entities.
 * `services/tripAdapter.ts` is the only place that maps the backend's
 * TripPlanResponse (see types/api.ts) into this shape.
 */

export interface TripSummary {
  id: string;
  origin: string;
  originCode?: string;
  dest: string;
  start: string;
  end: string;
  year: number;
  nights: number;
  travelers: number;
  budget: number;
  currency: string;
  style: string[];
  pace: string;
}

export interface BudgetLine {
  key: string;
  value: number;
  color: string;
  icon: string;
}

export interface BudgetSummary {
  total: number;
  spent: number;
  lines: BudgetLine[];
}

export interface FlightOption {
  id: string;
  airline: string;
  code: string;
  tag: string;
  tagClass: string;
  from: string;
  to: string;
  fromTime: string;
  toTime: string;
  stops: number;
  stopLabel: string;
  dur: string;
  price: number;
  perPerson: boolean;
  bag: string;
  note: string;
  legs: string[];
}

export interface StayOption {
  id: string;
  city: string;
  area: string;
  nights: number;
  name: string;
  type: string;
  rating: number;
  reviews: number;
  perNight: number;
  tag: string;
  tagClass: string;
  photo: 'terra' | 'sea' | 'olive' | 'gold';
  perks: string[];
}

export interface ItineraryItem {
  time: string;
  icon: string;
  title: string;
  note: string;
  cost: number;
  tag: string;
  tagClass: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  city: string;
  base: string;
  photo: 'terra' | 'sea' | 'olive' | 'gold';
  caption: string;
  summary: string;
  spend: number;
  items: ItineraryItem[];
}

export interface RouteSegment {
  mode: string;
  line: string;
  from: string;
  to: string;
  dur: string;
  detail: string;
}

export interface RouteOption {
  id: string;
  label: string;
  badge: string;
  badgeClass: string;
  total: string;
  price: string;
  co2: string;
  segments: RouteSegment[];
}

export interface RouteJourney {
  from: string;
  to: string;
  dist: string;
  why?: string;
  best?: { dur: string; price: string; label: string };
  options: RouteOption[];
}

export interface LocalApp {
  name: string;
  note: string;
  best: string;
  star?: boolean;
}

export interface LocalAppCategory {
  cat: string;
  icon: string;
  tone: string;
  blurb: string;
  items: LocalApp[];
}

export interface TripView {
  trip: TripSummary;
  budget: BudgetSummary;
  flights: FlightOption[];
  stays: StayOption[];
  itinerary: ItineraryDay[];
  routes: { primary: RouteJourney; tricky: RouteJourney };
  apps: LocalAppCategory[];
  warnings: string[];
}
