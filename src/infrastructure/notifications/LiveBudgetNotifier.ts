import { BudgetObserver } from '../../domain/ports/BudgetObserver';
import { BudgetChangedEvent } from '../../domain/events/BudgetChangedEvent';
import { BudgetExceededEvent } from '../../domain/events/BudgetExceededEvent';

/** Concrete Observer: pushes "the total updates live" to the client (WebSocket/SSE). */
export class LiveBudgetNotifier implements BudgetObserver {
  onBudgetChanged(event: BudgetChangedEvent): void {
    throw new Error('Not implemented: push a "budget updated" event to the client.');
  }

  onBudgetExceeded(event: BudgetExceededEvent): void {
    throw new Error('Not implemented: push a "you are over budget" alert to the client.');
  }
}
