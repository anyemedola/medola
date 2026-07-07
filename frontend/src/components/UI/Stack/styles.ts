import { styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

export interface StackStyleProps {
  $direction: 'row' | 'col';
  $gap: number;
  $wrap: boolean;
  $justify?: CSSProperties['justifyContent'];
  $align?: CSSProperties['alignItems'];
  $mt?: number;
  $mb?: number;
  $my?: number;
  $flex?: number | string;
  $minWidth?: number | string;
  $borderTop?: string;
  $pt?: number;
  $pb?: number;
}

/** Replaces the old `.row`/`.col`/`.gap-*`/`.between`/`.center`/`.wrapf` utility classes. */
export const StyledStack = styled('div', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<StackStyleProps>(({ $direction, $gap, $wrap, $justify, $align, $mt, $mb, $my, $flex, $minWidth, $borderTop, $pt, $pb }) => ({
  display: 'flex',
  flexDirection: $direction === 'row' ? 'row' : 'column',
  alignItems: $align ?? ($direction === 'row' ? 'center' : undefined),
  justifyContent: $justify,
  flexWrap: $wrap ? 'wrap' : 'nowrap',
  gap: $gap,
  marginTop: $my ?? $mt,
  marginBottom: $my ?? $mb,
  flex: $flex,
  minWidth: $minWidth,
  borderTop: $borderTop,
  paddingTop: $pt,
  paddingBottom: $pb,
}));
