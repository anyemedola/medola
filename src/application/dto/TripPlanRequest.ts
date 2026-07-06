import { Pace } from '../../domain/entities/UserPreferences';

/** Input boundary object — what a controller/chat gateway hands to PlanTripUseCase. */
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
