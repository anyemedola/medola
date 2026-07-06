import { DomainEvent } from './DomainEvent';
import { Money } from '../value-objects/Money';

export class BudgetExceededEvent extends DomainEvent {
  constructor(
    public readonly tripId: string,
    public readonly overBy: Money,
  ) {
    super();
  }
}
