import type { CSSProperties, ElementType, ReactNode } from 'react';
import { StyledText, type TextVariant } from './styles';

export interface TextProps {
  /** Font-family/weight role: eyebrow, display (serif headline) or serif. Omit for body text. */
  variant?: TextVariant;
  /** Combinable with `variant` — sets color to the muted ink tone. */
  muted?: boolean;
  /** Combinable with `variant` — sets the monospace font family. */
  mono?: boolean;
  tabnum?: boolean;
  /** Font size in px — for the one-off sizes that used to live in `style={{ fontSize }}`. */
  size?: number;
  weight?: number;
  color?: string;
  mt?: number;
  mb?: number;
  ml?: number;
  lineHeight?: number;
  letterSpacing?: string;
  maxWidth?: number | string;
  minWidth?: number | string;
  align?: 'left' | 'center' | 'right';
  /** `margin: 0 auto` — for centering a max-width paragraph. */
  centerX?: boolean;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Drop-in replacement for `<span className="muted|mono|eyebrow|display|serif tabnum">`. */
export function Text({
  variant = 'body',
  muted = false,
  mono = false,
  tabnum = false,
  size,
  weight,
  color,
  mt,
  mb,
  ml,
  lineHeight,
  letterSpacing,
  maxWidth,
  minWidth,
  align,
  centerX = false,
  as = 'span',
  className,
  style,
  children,
}: TextProps) {
  return (
    <StyledText
      as={as}
      className={className}
      style={style}
      $variant={variant}
      $muted={muted}
      $mono={mono}
      $tabnum={tabnum}
      $size={size}
      $weight={weight}
      $color={color}
      $mt={mt}
      $mb={mb}
      $ml={ml}
      $lineHeight={lineHeight}
      $letterSpacing={letterSpacing}
      $maxWidth={maxWidth}
      $minWidth={minWidth}
      $align={align}
      $centerX={centerX}
    >
      {children}
    </StyledText>
  );
}
