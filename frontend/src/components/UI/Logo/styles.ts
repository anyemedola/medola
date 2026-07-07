import { styled } from '@mui/material/styles';

export const LogoRow = styled('span')({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
});

export const LogoMark = styled('span')<{ $size: number; $color: string }>(({ $size, $color }) => ({
  width: $size + 8,
  height: $size + 8,
  borderRadius: 9,
  background: $color,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: `0 4px 12px -4px ${$color}`,
  flexShrink: 0,
}));

export const LogoText = styled('span')<{ $size: number; $mono: boolean; $color: string }>(({ theme, $size, $mono, $color }) => ({
  fontFamily: theme.medola.font.display,
  fontWeight: 400,
  fontSize: $size * 1.15,
  letterSpacing: '0.005em',
  color: $mono ? '#fff' : theme.medola.ink[900],
  '& > em': { color: $color, fontStyle: 'normal' },
}));
