import type { TripPlanRequest, TripApiResponse } from '../types/api';
import type { TripView } from '../types/trip';
import { httpClient, ApiError } from './httpClient';
import { adaptTripResponse } from './tripAdapter';
import { MOCK_TRIP } from '../data/mockTrip';

const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? 'true') !== 'false';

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
 * Talks to the Medola backend (POST /trips, GET /trips/:id, PATCH /trips/:id/budget).
 *
 * `VITE_USE_MOCK=true` (the default, see .env.example) skips the network call
 * and serves the Sicily demo dataset instead — the backend's HTTP layer
 * (src/interface/http/server.ts) still throws "Not implemented", so a real
 * call would fail today. Flip it to `false` once the server is wired up;
 * no other code needs to change.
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
    const response = await httpClient.post<TripApiResponse>('/trips', request);
    return adaptTripResponse(response);
  },

  async getTrip(tripId: string): Promise<TripView> {
    if (USE_MOCK) return delay({ ...MOCK_TRIP, trip: { ...MOCK_TRIP.trip, id: tripId } }, 300);

    const response = await httpClient.get<TripApiResponse>(`/trips/${tripId}`);
    return adaptTripResponse(response);
  },

  async adjustBudget(tripId: string, amount: number, currency: string): Promise<TripView> {
    if (USE_MOCK) {
      return delay({
        ...MOCK_TRIP,
        trip: { ...MOCK_TRIP.trip, id: tripId, budget: amount },
        budget: { ...MOCK_TRIP.budget, total: amount },
      });
    }

    const response = await httpClient.patch<TripApiResponse>(`/trips/${tripId}/budget`, { amount, currency });
    return adaptTripResponse(response);
  },
};

export { ApiError };
