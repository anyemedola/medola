import { Money } from '../value-objects/Money';
import { BudgetObserver } from '../ports/BudgetObserver';
import { BudgetChangedEvent } from '../events/BudgetChangedEvent';
import { BudgetExceededEvent } from '../events/BudgetExceededEvent';

export type BudgetCategory = 'FLIGHTS' | 'STAYS' | 'FOOD' | 'TRANSPORT' | 'EXPERIENCES';

/** Subject in the Observer pattern: every expense recorded fans out to subscribed observers. */
export class Budget {
  private readonly observers: BudgetObserver[] = [];
  private readonly allocations = new Map<BudgetCategory, Money>();
  private readonly spent = new Map<BudgetCategory, Money>();

  constructor(
    public readonly tripId: string,
    public readonly total: Money,
  ) {}

  subscribe(observer: BudgetObserver): void {
    this.observers.push(observer);
  }

  allocate(category: BudgetCategory, amount: Money): void {
    this.allocations.set(category, amount);
  }

  allocationFor(category: BudgetCategory): Money {
    return this.allocations.get(category) ?? Money.zero(this.total.currency);
  }

  spentOn(category: BudgetCategory): Money {
    return this.spent.get(category) ?? Money.zero(this.total.currency);
  }

  recordExpense(category: BudgetCategory, amount: Money): void {
    this.spent.set(category, this.spentOn(category).add(amount));
    this.notify(category);
  }

  remaining(): Money {
    const totalSpent = [...this.spent.values()].reduce(
      (acc, m) => acc.add(m),
      Money.zero(this.total.currency),
    );
    return this.total.subtract(totalSpent);
  }

  isOverBudget(): boolean {
    return this.remaining().amount < 0;
  }

  private notify(category: BudgetCategory): void {
    const changed = new BudgetChangedEvent(this.tripId, category, this.remaining());
    this.observers.forEach((observer) => observer.onBudgetChanged(changed));

    if (this.isOverBudget()) {
      const overBy = Money.of(Math.abs(this.remaining().amount), this.total.currency);
      const exceeded = new BudgetExceededEvent(this.tripId, overBy);
      this.observers.forEach((observer) => observer.onBudgetExceeded(exceeded));
    }
  }
}
