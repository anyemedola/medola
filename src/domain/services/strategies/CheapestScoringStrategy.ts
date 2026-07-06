import { OptionScoringStrategy, Priceable, ScoreLabel } from './OptionScoringStrategy';

export class CheapestScoringStrategy<T extends Priceable> implements OptionScoringStrategy<T> {
  readonly label: ScoreLabel = 'CHEAPEST';

  score(option: T, candidates: T[]): number {
    const prices = candidates.map((c) => c.price.amount);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    if (max === min) return 1;
    return 1 - (option.price.amount - min) / (max - min);
  }
}
