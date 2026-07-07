'use client';

import { useRef, useState, createRef } from 'react';
import { Icon } from '@/components/UI/Icon/Icon';
import { Photo } from '@/components/UI/Photo/Photo';
import { Header } from '@/components/UI/Header/Header';
import { Button } from '@/components/UI/Button/Button';
import { Card } from '@/components/UI/Card/Card';
import { Tag } from '@/components/UI/Tag/Tag';
import { Text } from '@/components/UI/Text/Text';
import { Stack } from '@/components/UI/Stack/Stack';
import { TabBar, TabBarItem } from '@/components/UI/TabBar/TabBar';
import { AppShell } from '@/components/UI/AppShell/AppShell';
import type { ItineraryDay, TripView } from '@/types/trip';
import { tagToneFromClass } from '@/lib/tagTone';
import { PricesView, RoutesView, AppsView } from './WorkspaceTabs';
import {
  BudgetLineDot,
  BudgetLineRow,
  BudgetTrack,
  BudgetTrackSegment,
  DayCardBody,
  DayCardGrid,
  DayCardItemsWrap,
  DayCardPanel,
  DayJumpButton,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineLine,
  TimelineRail,
  WsBody,
  WsGrid,
  WsRail,
  OverviewCardBody,
  DaySection,
} from './styles';

const WS_TABS = [
  { id: 'itinerary', label: 'Itinerary', icon: 'calendar' },
  { id: 'prices', label: 'Prices', icon: 'wallet' },
  { id: 'routes', label: 'Routes', icon: 'route' },
  { id: 'apps', label: 'Local apps', icon: 'layers' },
] as const;

type TabId = (typeof WS_TABS)[number]['id'];

function BudgetRail({ trip }: { trip: TripView }) {
  const { total, spent, lines } = trip.budget;
  return (
    <Card padding={18} sx={{ marginBottom: '18px' }}>
      <Stack between mb={4}>
        <Text muted size={13}>Trip total</Text>
        <Tag tone="olive">${total - spent} left</Tag>
      </Stack>
      <Stack gap={6} mb={12} align="baseline">
        <Text variant="display" size={34}>${spent.toLocaleString()}</Text>
        <Text muted mono size={12.5}>/ ${total.toLocaleString()}</Text>
      </Stack>
      <BudgetTrack>
        {lines.map((l, i) => <BudgetTrackSegment key={i} $pct={(l.value / total) * 100} $color={l.color} />)}
      </BudgetTrack>
      <Stack direction="col" gap={8}>
        {lines.map((l, i) => (
          <BudgetLineRow key={i}>
            <Stack gap={8}>
              <BudgetLineDot $color={l.color} />
              <Text size={13}>{l.key}</Text>
            </Stack>
            <Text mono tabnum weight={700} size={13}>${l.value}</Text>
          </BudgetLineRow>
        ))}
      </Stack>
    </Card>
  );
}

function TripRail({ trip, tab, onJumpDay, activeDay }: { trip: TripView; tab: TabId; onJumpDay: (day: number) => void; activeDay: number }) {
  const t = trip.trip;
  return (
    <WsRail>
      <Card padding={0} sx={{ overflow: 'hidden', marginBottom: '18px' }}>
        <Photo variant="sea" caption={`${t.dest.toLowerCase()} · trip overview`} height={96} />
        <OverviewCardBody>
          <Stack gap={8} mb={8}>
            <Icon name="mappin" size={16} color="var(--brand-600)" />
            <Text variant="display" size={24}>{t.dest}</Text>
          </Stack>
          <Stack direction="col" gap={8}>
            <Stack gap={8}><Icon name="calendar" size={14} color="var(--ink-500)" /><Text muted size={13}>{t.start} – {t.end}, {t.year} · {t.nights} nights</Text></Stack>
            <Stack gap={8}><Icon name="users" size={14} color="var(--ink-500)" /><Text muted size={13}>{t.travelers} travelers · from {t.origin}</Text></Stack>
            <Stack gap={8}><Icon name="sparkle" size={14} color="var(--ink-500)" /><Text muted size={13}>{t.style.join(' · ')}</Text></Stack>
          </Stack>
        </OverviewCardBody>
      </Card>
      <BudgetRail trip={trip} />
      {tab === 'itinerary' && (
        <div>
          <Text mono size={11} letterSpacing=".1em" color="var(--ink-500)" mt={4} mb={10} ml={4} as="div">JUMP TO DAY</Text>
          <Stack direction="col" gap={8}>
            {trip.itinerary.map((d) => (
              <DayJumpButton key={d.day} $active={activeDay === d.day} onClick={() => onJumpDay(d.day)}>
                <Text mono weight={700} size={13} color="var(--brand-600)" minWidth={24}>D{d.day}</Text>
                <Text weight={600} size={13.5} color="var(--ink-800)">{d.city}</Text>
              </DayJumpButton>
            ))}
          </Stack>
        </div>
      )}
    </WsRail>
  );
}

function DayCard({ d, refEl }: { d: ItineraryDay; refEl: React.RefObject<HTMLDivElement> }) {
  return (
    <DaySection ref={refEl} data-screen-label={`Day ${d.day}`}>
      <DayCardPanel padding={0}>
        <DayCardGrid>
          <Photo variant={d.photo} caption={d.caption} height={132} />
          <DayCardBody>
            <Stack between wrap gap={8} mb={6}>
              <Stack gap={12} align="baseline">
                <Text mono size={12.5} weight={700} color="var(--brand-600)" letterSpacing=".06em">DAY {d.day}</Text>
                <Text variant="display" size={27} lineHeight={1}>{d.city}</Text>
              </Stack>
              <Stack gap={8}><Icon name="calendar" size={13} color="var(--ink-500)" /><Text muted mono size={12}>{d.date}</Text></Stack>
            </Stack>
            <Text muted as="p" size={14.5} maxWidth={560}>{d.summary}</Text>
            <Stack gap={12} mt={10}>
              <Tag tone="sand"><Icon name="bed" size={13} />{d.base}</Tag>
              <Tag tone="gold">${d.spend} planned</Tag>
            </Stack>
          </DayCardBody>
        </DayCardGrid>
        <DayCardItemsWrap>
          {d.items.map((it, i) => {
            const last = i === d.items.length - 1;
            return (
              <TimelineItem key={i}>
                <TimelineLine>
                  <Text mono size={11.5} weight={700} color="var(--ink-500)" mb={6}>{it.time}</Text>
                  <TimelineDot><Icon name={it.icon} size={16} /></TimelineDot>
                  {!last && <TimelineRail />}
                </TimelineLine>
                <TimelineContent $last={last}>
                  <Stack between wrap gap={6}>
                    <Text weight={700} size={15}>{it.title}</Text>
                    <Stack gap={8}>
                      <Tag tone={tagToneFromClass(it.tagClass)}>{it.tag}</Tag>
                      <Text mono tabnum size={13} weight={700} color={it.cost ? undefined : 'var(--olive-600)'}>{it.cost ? `$${it.cost}` : 'free'}</Text>
                    </Stack>
                  </Stack>
                  <Text muted size={13.5} mt={2} as="div">{it.note}</Text>
                </TimelineContent>
              </TimelineItem>
            );
          })}
        </DayCardItemsWrap>
      </DayCardPanel>
    </DaySection>
  );
}

function ItineraryView({ trip, dayRefs }: { trip: TripView; dayRefs: React.RefObject<HTMLDivElement>[] }) {
  const totalSpend = trip.itinerary.reduce((a, d) => a + d.spend, 0);
  return (
    <div>
      <Stack between wrap gap={12} mb={22}>
        <div>
          <Text variant="eyebrow" as="div">Your itinerary</Text>
          <Text variant="display" as="h1" size={40} mt={8}>{trip.itinerary.length} days, {trip.trip.dest}</Text>
        </div>
        <Stack gap={12}>
          <Tag tone="olive" large><Icon name="wallet" size={14} />${totalSpend} on-the-ground</Tag>
          <Button variant="ghost" size="sm"><Icon name="refresh" size={15} />Re-balance</Button>
        </Stack>
      </Stack>
      {trip.itinerary.map((d, i) => <DayCard key={d.day} d={d} refEl={dayRefs[i]} />)}
    </div>
  );
}

export interface WorkspacePageProps {
  trip: TripView;
  onHome: () => void;
}

export function WorkspacePage({ trip, onHome }: WorkspacePageProps) {
  const [tab, setTab] = useState<TabId>('itinerary');
  const [activeDay, setActiveDay] = useState(1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const dayRefs = useRef(trip.itinerary.map(() => createRef<HTMLDivElement>())).current;

  const jumpDay = (day: number) => {
    setActiveDay(day);
    const el = dayRefs[day - 1]?.current;
    if (el && bodyRef.current) {
      bodyRef.current.scrollTo({ top: el.offsetTop - 24, behavior: 'smooth' });
    }
  };

  return (
    <AppShell>
      <Header
        onHome={onHome}
        center={
          <TabBar>
            {WS_TABS.map((t) => (
              <TabBarItem key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
                <Icon name={t.icon} size={16} /><span>{t.label}</span>
              </TabBarItem>
            ))}
          </TabBar>
        }
        right={
          <>
            <Tag tone="olive" large>${trip.budget.spent.toLocaleString()} / ${trip.budget.total.toLocaleString()}</Tag>
            <Button variant="primary" size="sm"><Icon name="check" size={15} />Book trip</Button>
          </>
        }
      />
      <WsGrid>
        <TripRail trip={trip} tab={tab} onJumpDay={jumpDay} activeDay={activeDay} />
        <WsBody ref={bodyRef}>
          {tab === 'itinerary' && <ItineraryView trip={trip} dayRefs={dayRefs} />}
          {tab === 'prices' && <PricesView trip={trip} />}
          {tab === 'routes' && <RoutesView trip={trip} />}
          {tab === 'apps' && <AppsView trip={trip} />}
        </WsBody>
      </WsGrid>
    </AppShell>
  );
}
