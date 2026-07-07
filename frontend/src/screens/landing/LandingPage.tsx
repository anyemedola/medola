'use client';

import { useState } from 'react';
import { Icon } from '@/components/UI/Icon/Icon';
import { Logo } from '@/components/UI/Logo/Logo';
import { Photo } from '@/components/UI/Photo/Photo';
import { Button } from '@/components/UI/Button/Button';
import { Card } from '@/components/UI/Card/Card';
import { Tag } from '@/components/UI/Tag/Tag';
import { Text } from '@/components/UI/Text/Text';
import { Stack } from '@/components/UI/Stack/Stack';
import { Input } from '@/components/UI/Input/Input';
import { VDivider } from '@/components/UI/VDivider/VDivider';
import { MODE_META } from '@/lib/modeMeta';
import { MOCK_TRIP } from '@/data/mockTrip';
import { medolaTagTones, type TagTone } from '@/theme';
import {
  AppsTeaserGrid,
  AppsTeaserSection,
  Collage,
  CollageBadgeSlot,
  CollageSlot,
  CtaCard,
  CtaSection,
  FeatCardGrid,
  FeatCardInner,
  FeatGrid,
  FooterBar,
  FooterInner,
  HeroArt,
  HeroGrid,
  HeroH1,
  HeroSearchCard,
  HeroSearchRow,
  IconBadge,
  IntroBlock,
  NavHeader,
  NavLinks,
  RhGrid,
  RouteCardBody,
  RouteCardFooter,
  RouteCardHeader,
  RouteCardPanel,
  RouteHighlightSection,
  SegmentRow,
  StatBox,
} from './styles';

function Nav({ onStart }: { onStart: () => void }) {
  return (
    <NavHeader>
      <Logo size={22} />
      <NavLinks>
        <a href="#how">How it works</a>
        <a href="#routes">Routes</a>
        <a href="#apps">Local apps</a>
        <a href="#pricing">Pricing</a>
      </NavLinks>
      <Button variant="primary" size="sm" onClick={onStart}>
        Plan a trip <Icon name="arrow" size={16} />
      </Button>
    </NavHeader>
  );
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <StatBox>
      <Text variant="display" size={30} lineHeight={1} as="div">{num}</Text>
      <Text muted size={12.5} mt={3} as="div">{label}</Text>
    </StatBox>
  );
}

function Hero({ onStart }: { onStart: () => void }) {
  const [dest, setDest] = useState('Sicily, Italy');
  const [budget] = useState(2400);
  return (
    <HeroGrid>
      <div>
        <Stack gap={12} mb={22}>
          <Tag tone="terra"><Icon name="sparkle" size={14} />AI trip planner</Tag>
          <Text mono size={12.5} muted>flights · stays · routes · itinerary</Text>
        </Stack>
        <HeroH1>
          <span>Plan the whole trip,</span>
          <em>down to the bus.</em>
        </HeroH1>
        <Text as="p" size={19} lineHeight={1.5} color="#24534F" maxWidth={480} mb={30}>
          Tell Medola where you're going and what you can spend. It compares flights and stays, builds a day-by-day plan, and maps every route — even the local buses other apps pretend don't exist.
        </Text>
        <HeroSearchCard padding={8}>
          <HeroSearchRow>
            <Icon name="mappin" size={18} color="var(--brand-600)" />
            <Input borderless value={dest} onChange={(e) => setDest(e.target.value)} />
          </HeroSearchRow>
          <VDivider height={26} />
          <Stack gap={8} minWidth="max-content">
            <Icon name="wallet" size={17} color="var(--ink-500)" />
            <Text mono tabnum size={14.5} weight={700}>${budget.toLocaleString()}</Text>
          </Stack>
          <Button variant="primary" onClick={onStart}>
            <Icon name="sparkle" size={17} /> Plan it
          </Button>
        </HeroSearchCard>
        <Stack gap={20} wrap mt={26}>
          <Stat num="190+" label="regions mapped to the last mile" />
          <VDivider height={30} />
          <Stat num="12k" label="local app tips, crowd-checked" />
          <VDivider height={30} />
          <Stat num="$0" label="to plan — pay only when you book" />
        </Stack>
      </div>
      <HeroArt>
        <Collage>
          <CollageSlot $slot={1}>
            <Photo variant="sea" caption="ortigia · syracuse" round={22} fill />
          </CollageSlot>
          <CollageSlot $slot={2}>
            <Photo variant="olive" caption="etna · slopes" round={22} fill />
          </CollageSlot>
          <CollageSlot $slot={3}>
            <Photo variant="gold" caption="noto · baroque" round={18} fill />
          </CollageSlot>
          <CollageBadgeSlot>
            <Card padding="12px 14px">
              <Stack gap={8} mb={6}>
                <Icon name="route" size={15} color="var(--brand-600)" />
                <Text mono size={11} letterSpacing=".08em" muted>WITHIN BUDGET</Text>
              </Stack>
              <Text variant="display" size={30} lineHeight={1} as="div">7 days · $2,188</Text>
              <Text muted size={12.5} mt={4} as="div">Palermo → Etna → Ortigia</Text>
            </Card>
          </CollageBadgeSlot>
        </Collage>
      </HeroArt>
    </HeroGrid>
  );
}

const FEATURES: Array<{ icon: string; tone: TagTone; title: string; body: string }> = [
  { icon: 'wallet', tone: 'terra', title: 'It actually fits your budget', body: 'Set a number once. Every flight, stay and experience Medola suggests is balanced against it — you watch the total update live, never blow past it.' },
  { icon: 'route', tone: 'sea', title: 'Routes where others give up', body: 'A Rome2Rio that doesn\'t quit at "no routes found." We stitch regional trains, one-a-day rural buses and shared 4x4s into one honest door-to-door plan.' },
  { icon: 'calendar', tone: 'gold', title: 'A day-by-day plan, not a list', body: 'Mornings, meals and transfers slotted into a realistic timeline by your pace — with the cost of each stop tallied as you go.' },
  { icon: 'layers', tone: 'olive', title: 'One price, all-in', body: 'Flights and stays compared side by side in a single view. Cheapest, fastest, best value — flagged, so you stop tab-hopping.' },
];

function Features() {
  return (
    <FeatGrid id="how">
      <IntroBlock $maxWidth={640} $mb={40}>
        <Text variant="eyebrow" as="div">Why Medola</Text>
        <Text variant="display" as="h2" size={44} mt={12}>Four things every other planner makes you do by hand.</Text>
      </IntroBlock>
      <FeatCardGrid>
        {FEATURES.map((f, i) => (
          <FeatCardInner key={i}>
            <Card>
              <IconBadge $bg={medolaTagTones[f.tone].bg} $fg={medolaTagTones[f.tone].text} $size={42} $radius={12} $mb={18}>
                <Icon name={f.icon} size={21} />
              </IconBadge>
              <Text as="h3" size={21} weight={700} letterSpacing="-0.01em" mb={9}>{f.title}</Text>
              <Text muted as="p" size={15} lineHeight={1.5}>{f.body}</Text>
            </Card>
          </FeatCardInner>
        ))}
      </FeatCardGrid>
    </FeatGrid>
  );
}

function RouteHighlight({ onStart }: { onStart: () => void }) {
  const segs: Array<{ mode: keyof typeof MODE_META; a: string; b: string; d: string }> = [
    { mode: 'train', a: 'Taormina-Giardini', b: 'Catania C.le', d: '50 min' },
    { mode: 'bus', a: 'Catania (Via Caronda)', b: 'Rifugio Sapienza', d: '2h · 1×/day 08:15' },
  ];
  return (
    <RouteHighlightSection id="routes">
      <RhGrid>
        <div>
          <Text variant="eyebrow" as="div" color="var(--gold-300)">The hard part, solved</Text>
          <Text variant="display" as="h2" size={46} mt={14} mb={18} color="var(--sand-50)">
            "No routes found"<br />is not an answer.
          </Text>
          <Text as="p" size={17} lineHeight={1.6} color="var(--sand-200)" maxWidth={440} mb={26}>
            In places like inland Sicily, the big routing apps shrug. Medola knows the once-a-day Etna bus, which station the shuttle really leaves from, and when to just split a 4x4. Real local knowledge, mapped.
          </Text>
          <Button variant="primary" onClick={onStart} sx={{ background: 'var(--gold-500)', color: 'var(--ink-900)', '&:hover': { background: 'var(--gold-600)' } }}>
            <Icon name="route" size={18} /> See a live route
          </Button>
        </div>
        <RouteCardPanel padding={0}>
          <RouteCardHeader between>
            <div>
              <Text mono size={11} muted letterSpacing=".06em" as="div">TAORMINA →</Text>
              <Text weight={700} size={16} as="div">Mount Etna craters</Text>
            </div>
            <Tag tone="terra">Medola pick</Tag>
          </RouteCardHeader>
          <RouteCardBody>
            {segs.map((s, i) => (
              <SegmentRow key={i} $last={i === segs.length - 1}>
                <IconBadge $bg={MODE_META[s.mode].bg} $fg={MODE_META[s.mode].color} $size={38} $radius={10}>
                  <Icon name={MODE_META[s.mode].icon} size={19} />
                </IconBadge>
                <Stack direction="col" gap={0} align="stretch" flex={1} minWidth={0}>
                  <Text size={14.5} weight={600} as="div">{s.a} <Text muted>→ </Text>{s.b}</Text>
                  <Text mono size={11.5} muted mt={2} as="div">{s.d}</Text>
                </Stack>
              </SegmentRow>
            ))}
            <RouteCardFooter between>
              <Text muted size={13}>Door to door</Text>
              <Stack gap={12}>
                <Text mono weight={700}>2h 10m</Text>
                <Tag tone="olive">€13.40</Tag>
              </Stack>
            </RouteCardFooter>
          </RouteCardBody>
        </RouteCardPanel>
      </RhGrid>
    </RouteHighlightSection>
  );
}

function AppsTeaser({ onStart }: { onStart: () => void }) {
  return (
    <AppsTeaserSection id="apps">
      <Stack between wrap gap={16} mb={32} align="flex-end">
        <IntroBlock $maxWidth={540} $mb={0}>
          <Text variant="eyebrow" as="div">On-the-ground</Text>
          <Text variant="display" as="h2" size={40} mt={12}>The apps locals actually open</Text>
          <Text muted as="p" size={16} mt={12}>Mobility, delivery, trails — the right tool for each place, not a generic list. Because Google Maps doesn't know the Catania bus times.</Text>
        </IntroBlock>
        <Button variant="ghost" onClick={onStart}>Explore all <Icon name="arrow" size={16} /></Button>
      </Stack>
      <AppsTeaserGrid>
        {MOCK_TRIP.apps.map((c, i) => {
          const tone = medolaTagTones[c.tone as TagTone] ?? medolaTagTones.sand;
          return (
            <Card key={i}>
              <IconBadge $bg={tone.bg} $fg={tone.text} $size={40} $radius={11} $mb={14}>
                <Icon name={c.icon} size={20} />
              </IconBadge>
              <Text as="h3" size={17} weight={700} mb={4}>{c.cat}</Text>
              <Text muted as="p" size={13.5} mb={14}>{c.blurb}</Text>
              <Stack direction="col" gap={8}>
                {c.items.slice(0, 3).map((a, j) => (
                  <Stack key={j} gap={8}>
                    <Icon name={a.star ? 'star' : 'check'} size={14} color={a.star ? 'var(--gold-500)' : 'var(--olive-500)'} />
                    <Text weight={600} size={13.5}>{a.name}</Text>
                  </Stack>
                ))}
              </Stack>
            </Card>
          );
        })}
      </AppsTeaserGrid>
    </AppsTeaserSection>
  );
}

function FinalCTA({ onStart }: { onStart: () => void }) {
  return (
    <CtaSection id="pricing">
      <CtaCard padding="clamp(36px, 6vw, 72px)">
        <Text variant="eyebrow" as="div" color="rgba(255,255,255,.8)">Free to plan</Text>
        <Text variant="display" as="h2" size={52} mt={14} mb={16}>Where are you going?</Text>
        <Text as="p" align="center" centerX size={18} color="rgba(255,255,255,.9)" maxWidth={460} mb={28}>
          Start with one sentence. Have a full, bookable, on-budget trip in minutes.
        </Text>
        <Button variant="primary" size="lg" onClick={onStart} sx={{ background: '#fff', color: 'var(--brand-700)', '&:hover': { background: '#f4f4f4' } }}>
          <Icon name="sparkle" size={19} /> Plan my trip free
        </Button>
      </CtaCard>
    </CtaSection>
  );
}

function Footer() {
  return (
    <FooterBar>
      <FooterInner>
        <Logo size={19} />
        <Text muted mono size={12}>© 2026 Medola · plan · compare · go</Text>
        <Stack gap={20}>
          <Text muted size={13.5} as="a">Privacy</Text>
          <Text muted size={13.5} as="a">Terms</Text>
          <Text muted size={13.5} as="a">Support</Text>
        </Stack>
      </FooterInner>
    </FooterBar>
  );
}

export function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div>
      <Nav onStart={onStart} />
      <Hero onStart={onStart} />
      <Features />
      <RouteHighlight onStart={onStart} />
      <AppsTeaser onStart={onStart} />
      <FinalCTA onStart={onStart} />
      <Footer />
    </div>
  );
}
