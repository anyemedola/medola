import type { BoxProps } from '@mui/material/Box';
import { StyledCard } from './styles';

export interface CardProps extends BoxProps {
  /** Mirrors the old `.card` (padding: 0) vs `.card-pad` (padding: 22) classes. Defaults to 22. */
  padding?: number | string;
}

/** Drop-in replacement for `<div className="card">` / `<div className="card card-pad">`. */
export function Card({ padding = 22, children, ...rest }: CardProps) {
  return (
    <StyledCard $padding={padding} {...rest}>
      {children}
    </StyledCard>
  );
}
