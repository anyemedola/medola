export type ScoreLabel = 'CHEAPEST' | 'FASTEST' | 'BEST_VALUE' | 'FLEXIBLE';

export interface Priceable {
  price: { amount: number };
}

export interface Timed {
  durationMinutes: number;
}

/** Strategy pattern behind the flags in "Compare & Book": Cheapest / Fastest / Best value. */
export interface OptionScoringStrategy<T> {
  readonly label: ScoreLabel;
  score(option: T, candidates: T[]): number;
}
