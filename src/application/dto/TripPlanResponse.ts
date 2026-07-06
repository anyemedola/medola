import { Trip } from '../../domain/entities/Trip';
import { ScoreLabel } from '../../domain/services/strategies/OptionScoringStrategy';

export interface ScoredOption {
  optionId: string;
  label: ScoreLabel;
}

/** Output boundary object — what PlanTripUseCase hands back to a controller/chat gateway. */
export interface TripPlanResponse {
  trip: Trip;
  flightOptions: ScoredOption[];
  stayOptions: ScoredOption[];
  warnings: string[];
}
