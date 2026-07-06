import { AdjustBudgetUseCase } from '../../../application/use-cases/AdjustBudgetUseCase';
import { Money } from '../../../domain/value-objects/Money';

export class BudgetController {
  constructor(private readonly adjustBudgetUseCase: AdjustBudgetUseCase) {}

  async adjustBudget(tripId: string, amount: number, currency: string) {
    return this.adjustBudgetUseCase.execute(tripId, Money.of(amount, currency));
  }
}
