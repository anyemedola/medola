import { DomainEvent } from './DomainEvent';
import { Money } from '../value-objects/Money';
import { BudgetCategory } from '../entities/Budget';

export class BudgetChangedEvent extends DomainEvent {
  constructor(
    public readonly tripId: string,
    public readonly category: BudgetCategory,
    public readonly newRemaining: Money,
  ) {
    super();
  }
}
