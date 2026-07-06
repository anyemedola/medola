import { BudgetRebalanceStrategy, RebalanceResult } from './BudgetRebalanceStrategy';
import { Budget, BudgetCategory } from '../../entities/Budget';
import { Trip } from '../../entities/Trip';
import { Money } from '../../value-objects/Money';

const CUT_ORDER: BudgetCategory[] = ['FLIGHTS', 'STAYS', 'FOOD'];
/** Never cut more than this fraction of a single category's allocation in one pass. */
const MAX_CUT_RATIO = 0.3;

/**
 * Mirrors the deck's example: "cheaper flights, a guesthouse night, more market meals" —
 * touch Flights/Stays/Food before ever trimming Experiences.
 */
export class CutTransportFirstStrategy implements BudgetRebalanceStrategy {
  rebalance(_trip: Trip, budget: Budget): RebalanceResult {
    let overBy = -budget.remaining().amount;
    const adjustedCategories: string[] = [];
    const notes: string[] = [];
    if (overBy <= 0) return { adjustedCategories, notes };

    for (const category of CUT_ORDER) {
      if (overBy <= 0) break;
      const current = budget.allocationFor(category);
      const cut = Math.min(current.amount * MAX_CUT_RATIO, overBy);
      if (cut <= 0) continue;

      budget.allocate(category, Money.of(current.amount - cut, budget.total.currency));
      overBy -= cut;
      adjustedCategories.push(category);
      notes.push(`Cut ${category} allocation by ${cut.toFixed(2)} to close the gap before touching Experiences`);
    }

    if (overBy > 0) {
      notes.push(`Still ${overBy.toFixed(2)} over after cutting flights, stays and food — raise the budget or shorten the trip`);
    }
    return { adjustedCategories, notes };
  }
}
