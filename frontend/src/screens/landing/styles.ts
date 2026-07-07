import { styled } from '@mui/material/styles';
import { Card } from '@/components/UI/Card/Card';
import { Stack } from '@/components/UI/Stack/Stack';

export const StatBox = styled('div')({ maxWidth: 150 });

export const IntroBlock = styled('div')<{ $maxWidth: number; $mb: number }>(({ $maxWidth, $mb }) => ({
  maxWidth: $maxWidth,
  marginBottom: $mb,
}));

export const HeroSearchCard = styled(Card)({
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  maxWidth: 520,
  borderRadius: 999,
});

export const RouteCardPanel = styled(Card)({ overflow: 'hidden', background: '#fff' });

export const RouteCardHeader = styled(Stack)(({ theme }) => ({
  padding: '16px 20px',
  borderBottom: `1px solid ${theme.medola.sand[150]}`,
}));

export const RouteCardBody = styled('div')({ padding: '10px 20px 18px' });

export const RouteCardFooter = styled(Stack)(({ theme }) => ({
  marginTop: 12,
  paddingTop: 12,
  borderTop: `1px solid ${theme.medola.sand[150]}`,
}));

export const NavHeader = styled('header')({
  width: '100%',
  maxWidth: 1180,
  margin: '0 auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '22px 28px',
});

export const NavLinks = styled('nav')(({ theme }) => ({
  display: 'flex',
  gap: 24,
  fontSize: 15,
  fontWeight: 500,
  color: theme.medola.ink[700],
  '& a': { transition: 'color .15s ease' },
  '& a:hover': { color: theme.medola.sea[700] },
  [theme.breakpoints.down(920)]: { display: 'none' },
}));

export const HeroGrid = styled('section')(({ theme }) => ({
  width: '100%',
  maxWidth: 1180,
  margin: '0 auto',
  padding: '28px 28px 40px',
  display: 'grid',
  gridTemplateColumns: '1.05fr 0.95fr',
  gap: 48,
  alignItems: 'center',
  opacity: 1,
  animation: 'riseUp .5s cubic-bezier(.2,.7,.2,1)',
  [theme.breakpoints.down(920)]: { gridTemplateColumns: '1fr', gap: 24 },
}));

export const HeroArt = styled('div')(({ theme }) => ({
  animationDelay: '.08s',
  [theme.breakpoints.down(920)]: { display: 'none' },
}));

export const HeroH1 = styled('h1')(({ theme }) => ({
  fontFamily: theme.medola.font.display,
  fontWeight: 400,
  letterSpacing: '-0.01em',
  fontSize: 'clamp(40px, 5.4vw, 76px)',
  lineHeight: 1.18,
  marginBottom: 26,
  textWrap: 'balance',
  '& em': { display: 'block', fontStyle: 'italic', color: theme.medola.sea[700], paddingBottom: '0.06em' },
}));

export const HeroSearchRow = styled('span')({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '0 8px 0 14px',
  flex: 1,
  minWidth: 0,
});

export const Collage = styled('div')({ position: 'relative', height: 480 });

export const CollageSlot = styled('div')<{ $slot: 1 | 2 | 3 }>(({ $slot }) => ({
  position: 'absolute',
  boxShadow: '0 18px 48px rgba(19,61,58,.15), 0 6px 16px rgba(19,61,58,.08)',
  ...($slot === 1 && { width: '60%', height: '64%', top: 0, right: 0 }),
  ...($slot === 2 && { width: '52%', height: '50%', bottom: 0, left: 0 }),
  ...($slot === 3 && { width: '40%', height: '38%', top: '32%', right: '8%', zIndex: 3, border: '4px solid #fff', borderRadius: 22 }),
}));

export const CollageBadgeSlot = styled('div')({ position: 'absolute', bottom: '8%', right: -10, zIndex: 4 });

export const IconBadge = styled('span', {
  shouldForwardProp: (prop) => !String(prop).startsWith('$'),
})<{ $bg: string; $fg?: string; $size: number; $radius: number; $mb?: number }>(({ $bg, $fg, $size, $radius, $mb }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: $size,
  height: $size,
  borderRadius: $radius,
  background: $bg,
  color: $fg,
  flexShrink: 0,
  marginBottom: $mb,
}));

export const CtaCard = styled(Card)({
  background: 'linear-gradient(135deg, #1A615D, #BF565E 70%, #0F3835)',
  color: '#fff',
  textAlign: 'center',
  border: 'none',
  overflow: 'hidden',
  position: 'relative',
});

export const FeatGrid = styled('section')(({ theme }) => ({
  width: '100%',
  maxWidth: 1180,
  margin: '0 auto',
  padding: '56px 28px',
}));

export const FeatCardGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: 18,
  [theme.breakpoints.down(920)]: { gridTemplateColumns: 'repeat(2, 1fr)' },
  [theme.breakpoints.down(560)]: { gridTemplateColumns: '1fr' },
}));

export const FeatCardInner = styled('div')({
  transition: 'transform .2s ease, box-shadow .2s ease',
  '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 4px 14px rgba(19,61,58,.09), 0 2px 6px rgba(19,61,58,.05)' },
});

export const RouteHighlightSection = styled('section')(({ theme }) => ({
  background: theme.medola.ink[900],
  color: theme.medola.sand[100],
  padding: '72px 0',
  marginTop: 20,
}));

export const RhGrid = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: 1180,
  margin: '0 auto',
  padding: '0 28px',
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 48,
  alignItems: 'center',
  [theme.breakpoints.down(860)]: { gridTemplateColumns: '1fr', gap: 30 },
}));

export const SegmentRow = styled('div')<{ $last: boolean }>(({ theme, $last }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '12px 0',
  borderBottom: $last ? 'none' : `1px dashed ${theme.medola.sand[200]}`,
}));

export const AppsTeaserSection = styled('section')({ width: '100%', maxWidth: 1180, margin: '0 auto', padding: '64px 28px' });

export const AppsTeaserGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: 18,
  [theme.breakpoints.down(920)]: { gridTemplateColumns: 'repeat(2, 1fr)' },
  [theme.breakpoints.down(560)]: { gridTemplateColumns: '1fr' },
}));

export const CtaSection = styled('section')({ width: '100%', maxWidth: 1180, margin: '0 auto', padding: '20px 28px 80px' });

export const FooterBar = styled('footer')(({ theme }) => ({ borderTop: `1px solid ${theme.medola.sand[200]}`, padding: '32px 0' }));

export const FooterInner = styled('div')({
  width: '100%',
  maxWidth: 1180,
  margin: '0 auto',
  padding: '0 28px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: 16,
});
