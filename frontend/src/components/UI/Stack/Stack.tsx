import type { CSSProperties, ElementType, ReactNode } from 'react';
import { StyledStack } from './styles';

export interface StackProps {
  direction?: 'row' | 'col';
  /** Gap in px — mirrors the old `.gap-2` (8) … `.gap-8` (32) scale, any value allowed. */
  gap?: number;
  wrap?: boolean;
  justify?: CSSProperties['justifyContent'];
  /** Shorthand for the old `.between` class. */
  between?: boolean;
  /** Shorthand for the old `.center` class (align + justify both centered). */
  center?: boolean;
  align?: CSSProperties['alignItems'];
  mt?: number;
  mb?: number;
  /** Vertical margin (top + bottom) — replaces `style={{ margin: '12px 0' }}`. */
  my?: number;
  pt?: number;
  pb?: number;
  /** Border-top shorthand — replaces `style={{ borderTop: '1px solid ...' }}`. */
  borderTop?: string;
  flex?: number | string;
  minWidth?: number | string;
  as?: ElementType;
  id?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onClick?: () => void;
}

/** Drop-in replacement for `<div className="row|col gap-N between wrapf">`. */
export function Stack({ direction = 'row', gap = 0, wrap = false, justify, between, center, align, mt, mb, my, pt, pb, borderTop, flex, minWidth, as = 'div', children, ...rest }: StackProps) {
  return (
    <StyledStack
      as={as}
      $direction={direction}
      $gap={gap}
      $wrap={wrap}
      $justify={between ? 'space-between' : center ? 'center' : justify}
      $align={center ? 'center' : align}
      $mt={mt}
      $mb={mb}
      $my={my}
      $pt={pt}
      $pb={pb}
      $borderTop={borderTop}
      $flex={flex}
      $minWidth={minWidth}
      {...rest}
    >
      {children}
    </StyledStack>
  );
}
