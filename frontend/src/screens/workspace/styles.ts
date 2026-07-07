import { styled } from '@mui/material/styles';
import { Card } from '@/components/UI/Card/Card';

/* ---------------- shell / rail ---------------- */

export const WsGrid = styled('div')(({ theme }) => ({
  flex: 1,
  display: 'grid',
  gridTemplateColumns: '280px 1fr',
  minHeight: 0,
  [theme.breakpoints.down(860)]: { gridTemplateColumns: '1fr' },
}));

export const WsRail = styled('aside')(({ theme }) => ({
  borderRight: `1px solid ${theme.medola.sand[200]}`,
  background: theme.medola.sand[100],
  padding: '22px 18px',
  overflowY: 'auto',
  [theme.breakpoints.down(860)]: { display: 'none' },
}));

export const WsBody = styled('div')({
  overflowY: 'auto',
  padding: '28px clamp(20px, 4vw, 44px) 80px',
});

export const OverviewCardBody = styled('div')({ padding: 16 });

export const DaySection = styled('section')({ marginBottom: 30 });

/* ---------------- budget rail ---------------- */

export const BudgetTrack = styled('div')(({ theme }) => ({
  display: 'flex',
  height: 10,
  borderRadius: 999,
  overflow: 'hidden',
  marginBottom: 14,
  background: theme.medola.sand[150],
}));

export const BudgetTrackSegment = styled('div')<{ $pct: number; $color: string }>(({ $pct, $color }) => ({
  width: `${$pct}%`,
  background: $color,
}));

export const BudgetLineRow = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: 13,
});

export const BudgetLineDot = styled('span')<{ $color: string }>(({ $color }) => ({
  width: 9,
  height: 9,
  borderRadius: 3,
  background: $color,
}));

/* ---------------- trip rail ---------------- */

export const DayJumpButton = styled('button')<{ $active: boolean }>(({ theme, $active }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  textAlign: 'left',
  padding: '9px 11px',
  borderRadius: 11,
  background: $active ? theme.medola.sea[100] : 'transparent',
  transition: 'background .15s',
  width: '100%',
}));

/* ---------------- itinerary ---------------- */

export const DayCardPanel = styled(Card)({ overflow: 'hidden' });

export const DayCardGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '180px 1fr',
  minHeight: 132,
  [theme.breakpoints.down(600)]: { gridTemplateColumns: '1fr' },
}));

export const DayCardBody = styled('div')({ padding: '18px 20px' });

export const DayCardItemsWrap = styled('div')({ padding: '8px 20px 18px' });

export const TimelineItem = styled('div')({
  display: 'grid',
  gridTemplateColumns: '54px 1fr',
  gap: 14,
  paddingTop: 12,
});

export const TimelineLine = styled('div')({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
});

export const TimelineDot = styled('span')(({ theme }) => ({
  width: 34,
  height: 34,
  borderRadius: 10,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  background: theme.medola.sand[100],
  border: `1px solid ${theme.medola.sand[200]}`,
  color: theme.medola.sea[700],
}));

export const TimelineRail = styled('span')(({ theme }) => ({
  width: 2,
  flex: 1,
  background: theme.medola.sand[200],
  margin: '4px 0',
}));

export const TimelineContent = styled('div')<{ $last: boolean }>(({ $last }) => ({
  paddingBottom: $last ? 0 : 6,
  flex: 1,
}));

/* ---------------- prices ---------------- */

export const FlightRowGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '150px 1fr auto',
  gap: 20,
  alignItems: 'center',
  [theme.breakpoints.down(640)]: { gridTemplateColumns: '1fr', gap: 12 },
}));

export const FlightCodeBadge = styled('span')(({ theme }) => ({
  width: 30,
  height: 30,
  borderRadius: 8,
  background: theme.medola.sand[100],
  border: `1px solid ${theme.medola.sand[200]}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: theme.medola.font.mono,
  fontSize: 12,
  fontWeight: 700,
}));

export const FlightPathLine = styled('div')(({ theme }) => ({
  height: 2,
  background: theme.medola.sand[200],
  margin: '5px 0',
  position: 'relative',
}));

export const StayGrid = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: 18,
});

/* ---------------- routes ---------------- */

export const RouteFinderCard = styled(Card)({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginBottom: 26,
  maxWidth: 620,
  flexWrap: 'wrap',
});

export const RouteEndpoint = styled('span')({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '0 10px',
  flex: 1,
  minWidth: 120,
});

export const RouteDot = styled('span')(({ theme }) => ({
  width: 9,
  height: 9,
  borderRadius: '50%',
  background: theme.medola.olive[500],
}));

export const JourneyCard = styled(Card)<{ $dark: boolean }>(({ theme, $dark }) => ({
  overflow: 'hidden',
  background: $dark ? theme.medola.ink[900] : '#fff',
  border: $dark ? 'none' : theme.medola.border,
}));

export const JourneyHead = styled('div')<{ $dark: boolean }>(({ theme, $dark }) => ({
  padding: '18px 20px',
  borderBottom: $dark ? '1px solid rgba(255,255,255,.1)' : `1px solid ${theme.medola.sand[150]}`,
}));

export const JourneyEndpointsRow = styled('div')({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  flexWrap: 'wrap',
});

export const JourneyBody = styled('div')<{ $dark: boolean }>(({ $dark }) => ({
  padding: 16,
  background: $dark ? 'rgba(255,255,255,.04)' : 'transparent',
}));

export const RouteCardPanel = styled(Card)<{ $open: boolean }>(({ theme, $open }) => ({
  overflow: 'hidden',
  borderColor: $open ? theme.medola.sea[500] : theme.medola.sand[200],
}));

export const RouteCardHeaderButton = styled('button')({
  width: '100%',
  textAlign: 'left',
  padding: '16px 18px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
});

export const RouteCardChevron = styled('span')<{ $open: boolean }>(({ theme, $open }) => ({
  transition: 'transform .2s',
  transform: $open ? 'rotate(90deg)' : 'none',
  color: theme.medola.ink[400],
}));

export const RouteCardDetail = styled('div')(({ theme }) => ({
  padding: '4px 18px 18px',
  borderTop: `1px solid ${theme.medola.sand[150]}`,
}));

export const SegmentIconBadge = styled('span')<{ $bg: string; $fg: string }>(({ $bg, $fg }) => ({
  width: 40,
  height: 40,
  borderRadius: 11,
  background: $bg,
  color: $fg,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
}));

export const SegmentRail = styled('span')(({ theme }) => ({
  width: 2,
  flex: 1,
  background: theme.medola.sand[200],
  margin: '4px 0',
  minHeight: 14,
}));

/* ---------------- apps ---------------- */

export const AppsGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: 18,
  [theme.breakpoints.down(760)]: { gridTemplateColumns: '1fr' },
}));

export const AppsCategoryHead = styled('div')<{ $bg: string }>(({ $bg }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '16px 18px',
  borderBottom: '1px solid rgba(0,0,0,.06)',
  background: $bg,
}));

export const AppsCategoryIcon = styled('span')<{ $fg: string }>(({ $fg }) => ({
  width: 40,
  height: 40,
  borderRadius: 11,
  background: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: $fg,
}));

export const AppItemRow = styled('div')<{ $last: boolean }>(({ $last }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
  padding: '12px 0',
  borderBottom: $last ? 'none' : '1px solid rgba(0,0,0,.04)',
}));

export const AppItemStar = styled('span')<{ $starred: boolean }>(({ theme, $starred }) => ({
  width: 26,
  flexShrink: 0,
  display: 'flex',
  justifyContent: 'center',
  paddingTop: 2,
  color: $starred ? theme.medola.gold[500] : theme.medola.olive[500],
}));

export const AppsItemsWrap = styled('div')({ padding: '6px 18px 14px' });

/* ---------------- small shared bits ---------------- */

export const AlignBox = styled('div')<{ $align: 'center' | 'right' | 'left' }>(({ $align }) => ({ textAlign: $align }));

export const OverlayPlaneIcon = styled('span')({ position: 'absolute', right: 0, top: -3 });

export const RouteGap = styled('div')({ height: 22 });
