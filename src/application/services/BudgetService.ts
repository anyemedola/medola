import { Budget, BudgetCategory } from '../../domain/entities/Budget';
import { Money } from '../../domain/value-objects/Money';
import { BudgetRebalanceStrategy } from '../../domain/services/strategies/BudgetRebalanceStrategy';
import { Trip } from '../../domain/entities/Trip';

/** Thin application coordinator — the actual rebalancing algorithm lives in the injected Strategy. */
export class BudgetService {
  constructor(private readonly rebalanceStrategy: BudgetRebalanceStrategy) {}

  allocate(budget: Budget, category: BudgetCategory, amount: Money): void {
    budget.allocate(category, amount);
  }

  recordExpense(budget: Budget, category: BudgetCategory, amount: Money): void {
    budget.recordExpense(category, amount);
  }

  rebalanceIfNeeded(trip: Trip): void {
    if (trip.budget.isOverBudget()) {
      this.rebalanceStrategy.rebalance(trip, trip.budget);
    }
  }
}
