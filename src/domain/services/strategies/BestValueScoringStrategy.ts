import { OptionScoringStrategy, Priceable, ScoreLabel, Timed } from './OptionScoringStrategy';

/** 1 for the lowest value in range, 0 for the highest — a flat range scores everyone as best. */
function normalize(value: number, min: number, max: number): number {
  return max === min ? 1 : 1 - (value - min) / (max - min);
}

export class BestValueScoringStrategy<T extends Priceable & Timed> implements OptionScoringStrategy<T> {
  readonly label: ScoreLabel = 'BEST_VALUE';

  score(option: T, candidates: T[]): number {
    const prices = candidates.map((c) => c.price.amount);
    const durations = candidates.map((c) => c.durationMinutes);
    const priceScore = normalize(option.price.amount, Math.min(...prices), Math.max(...prices));
    const speedScore = normalize(option.durationMinutes, Math.min(...durations), Math.max(...durations));
    return 0.6 * priceScore + 0.4 * speedScore;
  }
}
