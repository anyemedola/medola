import { OptionScoringStrategy, ScoreLabel, Timed } from './OptionScoringStrategy';

export class FastestScoringStrategy<T extends Timed> implements OptionScoringStrategy<T> {
  readonly label: ScoreLabel = 'FASTEST';

  score(option: T, candidates: T[]): number {
    const durations = candidates.map((c) => c.durationMinutes);
    const min = Math.min(...durations);
    const max = Math.max(...durations);
    if (max === min) return 1;
    return 1 - (option.durationMinutes - min) / (max - min);
  }
}
