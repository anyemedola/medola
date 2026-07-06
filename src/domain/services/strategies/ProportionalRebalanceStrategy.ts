import { BudgetRebalanceStrategy, RebalanceResult } from './BudgetRebalanceStrategy';
import { Budget, BudgetCategory } from '../../entities/Budget';
import { Trip } from '../../entities/Trip';
import { Money } from '../../value-objects/Money';

const CATEGORIES: BudgetCategory[] = ['FLIGHTS', 'STAYS', 'FOOD', 'TRANSPORT', 'EXPERIENCES'];

/** Shrinks every category's allocation by the same proportion until the plan fits the ceiling again. */
export class ProportionalRebalanceStrategy implements BudgetRebalanceStrategy {
  rebalance(_trip: Trip, budget: Budget): RebalanceResult {
    const totalAllocated = CATEGORIES.reduce((sum, c) => sum + budget.allocationFor(c).amount, 0);
    if (totalAllocated <= 0) return { adjustedCategories: [], notes: [] };

    const ratio = budget.total.amount / totalAllocated;
    const adjustedCategories: string[] = [];
    const notes: string[] = [];

    for (const category of CATEGORIES) {
      const current = budget.allocationFor(category);
      if (current.amount === 0) continue;
      const scaled = Money.of(current.amount * ratio, budget.total.currency);
      budget.allocate(category, scaled);
      adjustedCategories.push(category);
      notes.push(`${category} allocation scaled from ${current.amount} to ${scaled.amount} (${Math.round(ratio * 100)}% of plan)`);
    }
    return { adjustedCategories, notes };
  }
}
