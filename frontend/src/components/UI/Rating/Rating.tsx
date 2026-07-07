import { RatingBadge } from './styles';

export interface RatingProps {
  value: number;
}

export function Rating({ value }: RatingProps) {
  return <RatingBadge>{value.toFixed(1)}</RatingBadge>;
}
