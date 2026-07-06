import { BudgetChangedEvent } from '../events/BudgetChangedEvent';
import { BudgetExceededEvent } from '../events/BudgetExceededEvent';

/** Observer pattern contract subscribed to a Budget (the Subject). */
export interface BudgetObserver {
  onBudgetChanged(event: BudgetChangedEvent): void;
  onBudgetExceeded(event: BudgetExceededEvent): void;
}
