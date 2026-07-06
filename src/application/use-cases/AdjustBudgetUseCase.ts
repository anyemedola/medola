import { TripRepository } from '../../domain/ports/TripRepository';
import { BudgetService } from '../services/BudgetService';
import { Money } from '../../domain/value-objects/Money';
import { Budget, BudgetCategory } from '../../domain/entities/Budget';
import { Trip } from '../../domain/entities/Trip';

const CATEGORIES: BudgetCategory[] = ['FLIGHTS', 'STAYS', 'FOOD', 'TRANSPORT', 'EXPERIENCES'];

/** Backs "Slide the budget and the whole plan re-balances." */
export class AdjustBudgetUseCase {
  constructor(
    private readonly tripRepository: TripRepository,
    private readonly budgetService: BudgetService,
  ) {}

  async execute(tripId: string, newCeiling: Money): Promise<Trip> {
    const existing = await this.tripRepository.findById(tripId);
    if (!existing) {
      throw new Error(`Trip not found: ${tripId}`);
    }

    // Budget.total and Trip.budget are both readonly (by design — a Trip's budget
    // identity shouldn't mutate under it), so a ceiling change rebuilds a fresh
    // Budget/Trip pair carrying over the old allocations, spend and plan.
    const newBudget = new Budget(tripId, newCeiling);
    for (const category of CATEGORIES) {
      newBudget.allocate(category, existing.budget.allocationFor(category));
      const spent = existing.budget.spentOn(category);
      if (spent.amount > 0) newBudget.recordExpense(category, spent);
    }

    const updated = new Trip(existing.id, existing.origin, existing.destinations, existing.dateRange, existing.travelers, existing.preferences, newBudget);
    existing.plan.forEach((day) => updated.addDayPlan(day));
    existing.bookedStays.forEach((stay) => updated.addStay(stay));
    existing.bookedRoutes.forEach((route) => updated.addRoute(route));
    if (existing.currentStatus === 'PLANNED') updated.markPlanned();

    this.budgetService.rebalanceIfNeeded(updated);
    await this.tripRepository.save(updated);
    return updated;
  }
}
