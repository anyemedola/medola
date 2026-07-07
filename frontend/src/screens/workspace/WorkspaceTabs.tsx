'use client';

import { useState, type ReactNode } from 'react';
import { Icon } from '@/components/UI/Icon/Icon';
import { Photo } from '@/components/UI/Photo/Photo';
import { Rating } from '@/components/UI/Rating/Rating';
import { Button } from '@/components/UI/Button/Button';
import { Card } from '@/components/UI/Card/Card';
import { Tag } from '@/components/UI/Tag/Tag';
import { Text } from '@/components/UI/Text/Text';
import { Stack } from '@/components/UI/Stack/Stack';
import { MODE_META, type TransportModeIcon } from '@/lib/modeMeta';
import { tagToneFromClass } from '@/lib/tagTone';
import { medolaTagTones, type TagTone } from '@/theme';
import type { FlightOption, LocalAppCategory, RouteJourney, RouteOption, RouteSegment, StayOption, TripView } from '@/types/trip';
import {
  AppItemRow,
  AppItemStar,
  AppsCategoryHead,
  AppsCategoryIcon,
  AppsGrid,
  FlightCodeBadge,
  FlightPathLine,
  FlightRowGrid,
  JourneyBody,
  JourneyCard,
  JourneyEndpointsRow,
  JourneyHead,
  RouteCardChevron,
  RouteCardDetail,
  RouteCardHeaderButton,
  RouteCardPanel,
  RouteDot,
  RouteEndpoint,
  RouteFinderCard,
  SegmentIconBadge,
  SegmentRail,
  StayGrid,
  AlignBox,
  OverlayPlaneIcon,
  RouteGap,
  AppsItemsWrap,
  OverviewCardBody,
} from './styles';

export function SectionHead({ eyebrow, title, sub, right }: { eyebrow?: string; title: string; sub?: string; right?: ReactNode }) {
  return (
    <Stack between wrap gap={12} mb={20} align="flex-end">
      <div>
        {eyebrow && <Text variant="eyebrow" as="div">{eyebrow}</Text>}
        <Text variant="display" as="h1" size={38} mt={8} lineHeight={1.05}>{title}</Text>
        {sub && <Text muted as="p" size={15} mt={8} maxWidth={560}>{sub}</Text>}
      </div>
      {right}
    </Stack>
  );
}

/* ---------------- PRICES ---------------- */
function FlightRow({ f, selected, onSelect }: { f: FlightOption; selected: boolean; onSelect: () => void }) {
  return (
    <Card sx={{ borderColor: selected ? 'primary.main' : undefined, boxShadow: selected ? '0 0 0 3px rgba(44,129,123,.15)' : undefined, transition: 'all .15s' }}>
      <FlightRowGrid>
        <div>
          <Stack gap={8} mb={6}>
            <FlightCodeBadge>{f.code}</FlightCodeBadge>
            <Text weight={700} size={14.5}>{f.airline}</Text>
          </Stack>
          <Tag tone={tagToneFromClass(f.tagClass)}>{f.tag}</Tag>
        </div>
        <div>
          <Stack gap={16} align="center">
            <AlignBox $align="center">
              <Text mono size={18} weight={700} as="div">{f.fromTime}</Text>
              <Text muted mono size={11.5} as="div">{f.from}</Text>
            </AlignBox>
            <Stack direction="col" flex={1} minWidth={70} align="center">
              <Text muted mono size={11}>{f.dur}</Text>
              <FlightPathLine>
                <OverlayPlaneIcon><Icon name="plane" size={14} color="var(--brand-500)" /></OverlayPlaneIcon>
              </FlightPathLine>
              <Text muted size={11.5}>{f.stopLabel}</Text>
            </Stack>
            <AlignBox $align="center">
              <Text mono size={18} weight={700} as="div">{f.toTime}</Text>
              <Text muted mono size={11.5} as="div">{f.to}</Text>
            </AlignBox>
          </Stack>
          <Text muted size={12.5} mt={8} as="div">{f.note} · {f.bag}</Text>
        </div>
        <AlignBox $align="right">
          <Text variant="display" size={32} lineHeight={1} as="div">${f.price}</Text>
          <Text muted size={11.5} mb={10} as="div">per person</Text>
          <Button variant={selected ? 'primary' : 'ghost'} size="sm" onClick={onSelect} fullWidth>
            {selected ? (<><Icon name="check" size={15} />Selected</>) : 'Select'}
          </Button>
        </AlignBox>
      </FlightRowGrid>
    </Card>
  );
}

function StayCard({ s, selected, onSelect }: { s: StayOption; selected: boolean; onSelect: () => void }) {
  return (
    <Card padding={0} sx={{ overflow: 'hidden', borderColor: selected ? 'primary.main' : undefined, boxShadow: selected ? '0 0 0 3px rgba(44,129,123,.15)' : undefined }}>
      <Photo variant={s.photo} caption={s.city.toLowerCase()} height={130}>
        <Tag tone={tagToneFromClass(s.tagClass)} overlay>{s.tag}</Tag>
      </Photo>
      <OverviewCardBody>
        <Stack between mb={2}>
          <Text weight={700} size={16}>{s.name}</Text>
          <Rating value={s.rating} />
        </Stack>
        <Text muted size={13} as="div">{s.type} · {s.area}</Text>
        <Text muted mono size={11.5} mt={2} as="div">{s.reviews} reviews</Text>
        <Stack gap={8} wrap my={12}>
          {s.perks.map((p, i) => <Tag key={i} tone="sand">{p}</Tag>)}
        </Stack>
        <Stack between align="flex-end" borderTop="1px solid var(--sand-150)" pt={12}>
          <div>
            <Text variant="display" size={26}>${s.perNight}</Text>
            <Text muted size={12.5}> /night · {s.nights} nights</Text>
            <Text mono size={12.5} weight={700} color="var(--ink-700)" mt={2} as="div">${s.perNight * s.nights} total</Text>
          </div>
          <Button variant={selected ? 'primary' : 'ghost'} size="sm" onClick={onSelect}>{selected ? 'Selected' : 'Select'}</Button>
        </Stack>
      </OverviewCardBody>
    </Card>
  );
}

export function PricesView({ trip }: { trip: TripView }) {
  const [flight, setFlight] = useState(trip.flights[1]?.id);
  const [stays, setStays] = useState<Record<string, boolean>>(
    Object.fromEntries(trip.stays.map((s) => [s.id, true])),
  );
  return (
    <div>
      <SectionHead
        eyebrow="Compare & book"
        title="One price, everything in"
        sub="Flights and stays scored against your budget. We flag the cheapest, fastest and best-value — you're not tab-hopping across ten sites."
        right={<Tag tone="olive" large><Icon name="shield" size={14} />Prices live · {trip.trip.start}</Tag>}
      />
      <Stack gap={12} mb={14}>
        <Icon name="plane" size={18} color="var(--brand-600)" />
        <Text as="h2" size={19} weight={800}>Flights</Text>
        <Text muted size={13.5}>{trip.trip.origin} → {trip.trip.dest} · {trip.trip.start}</Text>
      </Stack>
      <Stack direction="col" gap={12} mb={36}>
        {trip.flights.map((f) => <FlightRow key={f.id} f={f} selected={flight === f.id} onSelect={() => setFlight(f.id)} />)}
      </Stack>
      <Stack gap={12} mb={14}>
        <Icon name="bed" size={18} color="var(--brand-600)" />
        <Text as="h2" size={19} weight={800}>Stays</Text>
        <Text muted size={13.5}>{trip.stays.length} bases · {trip.trip.nights} nights</Text>
      </Stack>
      <StayGrid>
        {trip.stays.map((s) => <StayCard key={s.id} s={s} selected={!!stays[s.id]} onSelect={() => setStays((p) => ({ ...p, [s.id]: !p[s.id] }))} />)}
      </StayGrid>
    </div>
  );
}

/* ---------------- ROUTES ---------------- */
function Segment({ s, last }: { s: RouteSegment; last: boolean }) {
  const m = MODE_META[(s.mode as TransportModeIcon)] || MODE_META.walk;
  return (
    <Stack gap={12} align="stretch">
      <Stack direction="col" align="center">
        <SegmentIconBadge $bg={m.bg} $fg={m.color}>
          <Icon name={m.icon} size={20} />
        </SegmentIconBadge>
        {!last && <SegmentRail />}
      </Stack>
      <Stack direction="col" gap={0} flex={1} pb={last ? 0 : 16}>
        <Stack between wrap gap={6}>
          <Text weight={700} size={14.5}>{s.line}</Text>
          <Text mono size={12.5} weight={700} color="var(--ink-600)">{s.dur}</Text>
        </Stack>
        <Text size={13.5} color="var(--ink-700)" mt={1} as="div">{s.from} <Text muted>→</Text> {s.to}</Text>
        <Text muted size={12.5} mt={3} as="div">{s.detail}</Text>
      </Stack>
    </Stack>
  );
}

function RouteCard({ r, open, onToggle }: { r: RouteOption; open: boolean; onToggle: () => void }) {
  return (
    <RouteCardPanel padding={0} $open={open}>
      <RouteCardHeaderButton onClick={onToggle}>
        <div>
          <Stack gap={8} mb={4}>
            <Text weight={700} size={15}>{r.label}</Text>
            <Tag tone={tagToneFromClass(r.badgeClass)}>{r.badge}</Tag>
          </Stack>
          <Stack gap={12}>
            <Text muted mono size={12.5}>{r.co2}</Text>
            <Text muted size={12.5}>{r.segments.length} legs</Text>
          </Stack>
        </div>
        <Stack gap={12} align="center">
          <AlignBox $align="right">
            <Text mono weight={700} size={15} as="div">{r.total}</Text>
            <Text variant="display" size={22} color="var(--brand-600)" as="div">{r.price}</Text>
          </AlignBox>
          <RouteCardChevron $open={open}><Icon name="chevron" size={18} /></RouteCardChevron>
        </Stack>
      </RouteCardHeaderButton>
      {open && (
        <RouteCardDetail>
          <Stack direction="col" gap={0}>
            {r.segments.map((s, i) => <Segment key={i} s={s} last={i === r.segments.length - 1} />)}
          </Stack>
        </RouteCardDetail>
      )}
    </RouteCardPanel>
  );
}

function Journey({ data, dark }: { data: RouteJourney; dark?: boolean }) {
  const [open, setOpen] = useState<string | null>(data.options[0]?.id ?? null);
  return (
    <JourneyCard padding={0} $dark={!!dark}>
      <JourneyHead $dark={!!dark}>
        {dark && <Tag tone="gold" mb={10}><Icon name="sparkle" size={13} />Where Rome2Rio gives up</Tag>}
        <JourneyEndpointsRow>
          <Text variant="display" size={26} color={dark ? 'var(--sand-50)' : 'var(--ink-900)'}>{data.from}</Text>
          <Icon name="arrow" size={20} color={dark ? 'var(--gold-300)' : 'var(--brand-500)'} />
          <Text variant="display" size={26} color={dark ? 'var(--sand-50)' : 'var(--ink-900)'}>{data.to}</Text>
          {data.dist && <Text muted mono size={12.5} color={dark ? 'var(--sand-300)' : undefined}>· {data.dist}</Text>}
        </JourneyEndpointsRow>
        {data.why && <Text as="p" size={14.5} color="var(--sand-200)" mt={10} maxWidth={620}>{data.why}</Text>}
      </JourneyHead>
      <JourneyBody $dark={!!dark}>
        <Stack direction="col" gap={12}>
          {data.options.map((r) => <RouteCard key={r.id} r={r} open={open === r.id} onToggle={() => setOpen(open === r.id ? null : r.id)} />)}
        </Stack>
      </JourneyBody>
    </JourneyCard>
  );
}

export function RoutesView({ trip }: { trip: TripView }) {
  return (
    <div>
      <SectionHead
        eyebrow="Door to door"
        title="Every route, the honest way"
        sub="Trains, intercity coaches, shuttles, ferries and shared transfers — stitched into real journeys. Including the ones other apps can't find."
      />
      <RouteFinderCard padding={8}>
        <RouteEndpoint>
          <RouteDot />
          <Text weight={600} size={14.5}>{trip.routes.primary.from}</Text>
        </RouteEndpoint>
        <Icon name="arrow" size={16} color="var(--ink-400)" />
        <RouteEndpoint>
          <Icon name="mappin" size={14} color="var(--brand-600)" />
          <Text weight={600} size={14.5}>{trip.routes.primary.to}</Text>
        </RouteEndpoint>
        <Button variant="primary" size="sm" sx={{ borderRadius: '999px' }}><Icon name="search" size={15} />Find routes</Button>
      </RouteFinderCard>
      <Journey data={trip.routes.primary} />
      <RouteGap />
      <Journey data={trip.routes.tricky} dark />
    </div>
  );
}

/* ---------------- APPS ---------------- */
function AppsCategoryCard({ c }: { c: LocalAppCategory }) {
  const tone = medolaTagTones[c.tone as TagTone] ?? medolaTagTones.sand;
  return (
    <Card padding={0} sx={{ overflow: 'hidden' }}>
      <AppsCategoryHead $bg={tone.bg}>
        <AppsCategoryIcon $fg={tone.text}>
          <Icon name={c.icon} size={20} />
        </AppsCategoryIcon>
        <div>
          <Text weight={800} size={16} as="div">{c.cat}</Text>
          <Text muted size={13} as="div">{c.blurb}</Text>
        </div>
      </AppsCategoryHead>
      <AppsItemsWrap>
        {c.items.map((a, j) => (
          <AppItemRow key={j} $last={j === c.items.length - 1}>
            <AppItemStar $starred={!!a.star}>
              <Icon name={a.star ? 'star' : 'check'} size={16} fill={a.star ? 'current' : 'none'} />
            </AppItemStar>
            <Stack direction="col" flex={1}>
              <Stack between wrap gap={6}>
                <Text weight={700} size={14.5}>{a.name}</Text>
                <Tag tone="sand">{a.best}</Tag>
              </Stack>
              <Text muted size={13} mt={2} as="div">{a.note}</Text>
            </Stack>
          </AppItemRow>
        ))}
      </AppsItemsWrap>
    </Card>
  );
}

export function AppsView({ trip }: { trip: TripView }) {
  return (
    <div>
      <SectionHead
        eyebrow="On the ground"
        title="The apps locals actually open"
        sub="Curated for the destination, not a generic global list — because the big maps miss local bus times and most delivery apps don't cover every town."
      />
      <AppsGrid>
        {trip.apps.map((c, i) => <AppsCategoryCard key={i} c={c} />)}
      </AppsGrid>
    </div>
  );
}
