import { styled } from '@mui/material/styles';

export type PhotoVariant = 'terra' | 'sea' | 'olive' | 'gold';

const GRADIENTS: Record<PhotoVariant, string> = {
  terra: `radial-gradient(120% 120% at 18% 8%, rgba(255,214,216,.55), transparent 55%),
    radial-gradient(120% 120% at 92% 92%, rgba(26,97,93,.42), transparent 58%),
    linear-gradient(135deg, #EFA8AC, #D97C82 48%, #1A615D)`,
  sea: `radial-gradient(120% 120% at 80% 10%, rgba(255,214,216,.32), transparent 55%),
    linear-gradient(135deg, #2C817B, #0F3835)`,
  olive: `radial-gradient(120% 120% at 22% 12%, rgba(255,214,216,.40), transparent 55%),
    linear-gradient(135deg, #B8C897, #5E7038 68%, #0F3835)`,
  gold: `radial-gradient(120% 120% at 80% 90%, rgba(26,97,93,.34), transparent 55%),
    linear-gradient(135deg, #F3BFC2, #EFA8AC 55%, #D9A46A)`,
};

export const PhotoFrame = styled('div', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $variant: PhotoVariant; $round: number | string; $fill: boolean }>(({ $variant, $round, $fill }) => ({
  position: 'relative',
  overflow: 'hidden',
  borderRadius: $round,
  background: GRADIENTS[$variant],
  display: 'flex',
  alignItems: 'flex-end',
  isolation: 'isolate',
  ...($fill && { width: '100%', height: '100%' }),
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    opacity: 0.5,
    mixBlendMode: 'overlay',
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
  },
  '& > *': { position: 'relative', zIndex: 2 },
}));

export const PhotoCaption = styled('span')({
  fontFamily: "'Space Mono', ui-monospace, monospace",
  fontSize: 11,
  letterSpacing: '.06em',
  color: 'rgba(255,255,255,.92)',
  textTransform: 'lowercase',
  padding: '10px 12px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 7,
  '&::before': {
    content: '""',
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#fff',
    opacity: 0.8,
  },
});
