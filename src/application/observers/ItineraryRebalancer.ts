import { BudgetObserver } from '../../domain/ports/BudgetObserver';
import { BudgetChangedEvent } from '../../domain/events/BudgetChangedEvent';
import { BudgetExceededEvent } from '../../domain/events/BudgetExceededEvent';
import { ItineraryService } from '../services/ItineraryService';

/** Concrete Observer: reacts to a blown budget by asking ItineraryService to re-plan under the new ceiling. */
export class ItineraryRebalancer implements BudgetObserver {
  constructor(private readonly itineraryService: ItineraryService) {}

  onBudgetChanged(event: BudgetChangedEvent): void {}

  onBudgetExceeded(event: BudgetExceededEvent): void {
    throw new Error('Not implemented: trigger itineraryService.generate() again with a tighter ceiling.');
  }
}
