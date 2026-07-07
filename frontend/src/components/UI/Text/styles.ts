import { styled } from '@mui/material/styles';

export type TextVariant = 'body' | 'eyebrow' | 'display' | 'serif';

export interface TextStyleProps {
  $variant: TextVariant;
  $muted: boolean;
  $mono: boolean;
  $tabnum: boolean;
  $size?: number;
  $weight?: number;
  $color?: string;
  $mt?: number;
  $mb?: number;
  $ml?: number;
  $lineHeight?: number;
  $letterSpacing?: string;
  $maxWidth?: number | string;
  $minWidth?: number | string;
  $align?: 'left' | 'center' | 'right';
  $centerX?: boolean;
}

/** Replaces the old `.muted`/`.mono`/`.eyebrow`/`.display`/`.serif`/`.tabnum` utility classes. */
export const StyledText = styled('span', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<TextStyleProps>(({ theme, $variant, $muted, $mono, $tabnum, $size, $weight, $color, $mt, $mb, $ml, $lineHeight, $letterSpacing, $maxWidth, $minWidth, $align, $centerX }) => ({
  ...($variant === 'display' && {
    fontFamily: theme.medola.font.display,
    fontWeight: 400,
    lineHeight: 0.98,
    letterSpacing: '-0.01em',
  }),
  ...($variant === 'serif' && {
    fontFamily: theme.medola.font.display,
    fontWeight: 400,
  }),
  ...($variant === 'eyebrow' && {
    fontFamily: theme.medola.font.mono,
    fontSize: 12,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: theme.medola.terra[700],
  }),
  ...($mono && { fontFamily: theme.medola.font.mono }),
  ...($muted && { color: theme.medola.ink[500] }),
  ...($tabnum && { fontVariantNumeric: 'tabular-nums' }),
  ...($size !== undefined && { fontSize: $size }),
  ...($weight !== undefined && { fontWeight: $weight }),
  ...($color !== undefined && { color: $color }),
  ...($mt !== undefined && { marginTop: $mt }),
  ...($mb !== undefined && { marginBottom: $mb }),
  ...($ml !== undefined && { marginLeft: $ml }),
  ...($lineHeight !== undefined && { lineHeight: $lineHeight }),
  ...($letterSpacing !== undefined && { letterSpacing: $letterSpacing }),
  ...($maxWidth !== undefined && { maxWidth: $maxWidth }),
  ...($minWidth !== undefined && { minWidth: $minWidth }),
  ...($align !== undefined && { textAlign: $align }),
  ...($centerX && { marginLeft: 'auto', marginRight: 'auto' }),
}));
