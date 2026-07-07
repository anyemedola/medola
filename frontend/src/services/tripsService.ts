import type { TripPlanRequest, TripApiResponse } from '../types/api';
import type { TripView } from '../types/trip';
import { api } from './api';
import { adaptTripResponse } from './tripAdapter';
import { MOCK_TRIP } from '../data/mockTrip';

const USE_MOCK = (process.env.NEXT_PUBLIC_USE_MOCK ?? 'true') !== 'false';

function delay<T>(value: T, ms = 900): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export interface PlanTripInput {
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budgetCeiling: number;
  currency: string;
  pace: TripPlanRequest['pace'];
  interests: string[];
}

/**
 * Talks to the Medola backend (POST /trips, GET /trips/:id, PATCH /trips/:id/budget)
 * through the axios client in `services/api.ts`.
 *
 * `NEXT_PUBLIC_USE_MOCK=true` (the default, see .env.example) skips the network call
 * and serves the Sicily demo dataset instead. Flip it to `false` once the backend's
 * providers/LLM stubs are implemented (see the backend short-term tasks) — no other
 * frontend code needs to change.
 */
export const tripsService = {
  async planTrip(input: PlanTripInput): Promise<TripView> {
    if (USE_MOCK) {
      return delay({
        ...MOCK_TRIP,
        trip: {
          ...MOCK_TRIP.trip,
          origin: input.origin || MOCK_TRIP.trip.origin,
          dest: input.destination || MOCK_TRIP.trip.dest,
          travelers: input.travelers,
          budget: input.budgetCeiling,
          pace: input.pace,
          style: input.interests.length ? input.interests : MOCK_TRIP.trip.style,
        },
      });
    }

    const request: TripPlanRequest = {
      originLabel: input.origin,
      destinationLabel: input.destination,
      startDate: input.startDate,
      endDate: input.endDate,
      travelers: input.travelers,
      budgetCeiling: input.budgetCeiling,
      currency: input.currency,
      pace: input.pace,
      interests: input.interests,
    };
    const { data } = await api.post<TripApiResponse>('/trips', request);
    return adaptTripResponse(data);
  },

  async getTrip(tripId: string): Promise<TripView> {
    if (USE_MOCK) return delay({ ...MOCK_TRIP, trip: { ...MOCK_TRIP.trip, id: tripId } }, 300);

    const { data } = await api.get<TripApiResponse>(`/trips/${tripId}`);
    return adaptTripResponse(data);
  },

  async adjustBudget(tripId: string, amount: number, currency: string): Promise<TripView> {
    if (USE_MOCK) {
      return delay({
        ...MOCK_TRIP,
        trip: { ...MOCK_TRIP.trip, id: tripId, budget: amount },
        budget: { ...MOCK_TRIP.budget, total: amount },
      });
    }

    const { data } = await api.patch<TripApiResponse>(`/trips/${tripId}/budget`, { amount, currency });
    return adaptTripResponse(data);
  },
};

export { ApiError } from './api';
