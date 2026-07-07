import { styled } from '@mui/material/styles';
import { Card } from '@/components/UI/Card/Card';

export const ChatScreenGrid = styled('div')(({ theme }) => ({
  flex: 1,
  display: 'grid',
  gridTemplateColumns: '1fr 380px',
  minHeight: 0,
  [theme.breakpoints.down(900)]: { gridTemplateColumns: '1fr' },
}));

export const ChatMain = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
});

export const ChatThread = styled('div')({
  flex: 1,
  overflowY: 'auto',
  padding: '32px clamp(20px, 5vw, 64px)',
});

export const RefineAside = styled('aside')(({ theme }) => ({
  borderLeft: `1px solid ${theme.medola.sand[200]}`,
  background: theme.medola.sand[100],
  padding: 24,
  overflowY: 'auto',
  [theme.breakpoints.down(900)]: { display: 'none' },
}));

export const ChatComposer = styled('div')(({ theme }) => ({
  padding: '16px clamp(20px, 5vw, 64px) 24px',
  borderTop: `1px solid ${theme.medola.sand[200]}`,
  background: theme.medola.sand[50],
}));

export const ComposerBar = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  background: '#fff',
  border: `1px solid ${theme.medola.sand[200]}`,
  borderRadius: theme.medola.radius.pill,
  padding: 6,
  boxShadow: theme.medola.shadow.sm,
}));

export const Bubble = styled('div')({
  maxWidth: 600,
  animation: 'riseUp .4s ease',
  marginBottom: 26,
});

export const BubbleAiRow = styled(Bubble)({
  display: 'flex',
  gap: 12,
});

export const BubbleAiBody = styled('div', {
  shouldForwardProp: (prop) => prop !== '$wide',
})<{ $wide?: boolean }>(({ theme, $wide }) => ({
  background: '#fff',
  border: `1px solid ${theme.medola.sand[200]}`,
  padding: '16px 18px',
  borderRadius: '4px 20px 20px 20px',
  boxShadow: theme.medola.shadow.sm,
  ...($wide && { width: '100%', maxWidth: 560 }),
}));

export const BubbleUser = styled(Bubble)(({ theme }) => ({
  marginLeft: 'auto',
  background: theme.medola.sea[700],
  color: '#fff',
  padding: '13px 18px',
  borderRadius: '20px 20px 4px 20px',
  width: 'fit-content',
  maxWidth: '78%',
  fontSize: 15,
}));

export const TypingDot = styled('span')<{ $delay: number }>(({ theme, $delay }) => ({
  width: 7,
  height: 7,
  borderRadius: '50%',
  background: theme.medola.ink[400],
  animation: 'dotpulse 1.1s infinite',
  animationDelay: `${$delay}s`,
}));

export const PlanRow = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '10px 12px',
  background: theme.medola.sand[100],
  borderRadius: 12,
}));

export const PlanRowIcon = styled('span')(({ theme }) => ({
  width: 32,
  height: 32,
  borderRadius: 9,
  background: '#fff',
  border: `1px solid ${theme.medola.sand[200]}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.medola.sea[700],
  flexShrink: 0,
}));

export const EstimateBanner = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 14px',
  background: theme.medola.olive[100],
  borderRadius: 12,
  marginBottom: 16,
}));

export const SuggestionsRow = styled('div')({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  marginBottom: 12,
});

export const FieldBlock = styled('div')({ marginBottom: 22 });

export const FieldHeadRow = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: 10,
});

export const FieldLabel = styled('span')(({ theme }) => ({
  fontSize: 13,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '.04em',
  color: theme.medola.ink[700],
}));

export const FieldHint = styled('span')(({ theme }) => ({
  fontFamily: theme.medola.font.mono,
  fontSize: 12,
  color: theme.medola.ink[500],
}));

export const EstimateCard = styled(Card)({ background: '#fff', marginTop: 4 });

export const EstimateTopRow = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: 10,
});

export const EstimateTrack = styled('div')(({ theme }) => ({
  height: 8,
  borderRadius: 999,
  background: theme.medola.sand[150],
  overflow: 'hidden',
  marginBottom: 10,
}));

export const EstimateFill = styled('div')<{ $pct: number; $over: boolean }>(({ theme, $pct, $over }) => ({
  width: `${$pct}%`,
  height: '100%',
  background: $over ? theme.medola.terra[500] : theme.medola.olive[500],
  borderRadius: 999,
  transition: 'width .3s ease',
}));

export const EstimateBottomRow = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
});
