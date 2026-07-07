import type { ElementType, ReactNode } from 'react';
import { StyledWrap } from './styles';

export interface WrapProps {
  as?: ElementType;
  pt?: number;
  pb?: number;
  id?: string;
  className?: string;
  children?: ReactNode;
}

/** Drop-in replacement for `<div className="wrap">` (the 1180px centered container). */
export function Wrap({ as = 'div', pt, pb, children, ...rest }: WrapProps) {
  return (
    <StyledWrap as={as} $pt={pt} $pb={pb} {...rest}>
      {children}
    </StyledWrap>
  );
}
