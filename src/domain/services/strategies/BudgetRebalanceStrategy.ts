import { Budget } from '../../entities/Budget';
import { Trip } from '../../entities/Trip';

export interface RebalanceResult {
  adjustedCategories: string[];
  notes: string[];
}

/** Strategy pattern: "You set the number. We stay under it." — the algorithm is swappable. */
export interface BudgetRebalanceStrategy {
  rebalance(trip: Trip, budget: Budget): RebalanceResult;
}
