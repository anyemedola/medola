'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/UI/Icon/Icon';
import { Header } from '@/components/UI/Header/Header';
import { Avatar } from '@/components/UI/Avatar/Avatar';
import { Button } from '@/components/UI/Button/Button';
import { Text } from '@/components/UI/Text/Text';
import { Stack } from '@/components/UI/Stack/Stack';
import { Chip } from '@/components/UI/Chip/Chip';
import { Tag } from '@/components/UI/Tag/Tag';
import { TabBar, TabBarItem } from '@/components/UI/TabBar/TabBar';
import { Input } from '@/components/UI/Input/Input';
import { AppShell } from '@/components/UI/AppShell/AppShell';
import { BudgetSlider } from '@/components/UI/BudgetSlider/BudgetSlider';
import type { Pace } from '@/types/api';
import { cannedReply } from './cannedReply';
import {
  BubbleAiRow,
  BubbleAiBody,
  BubbleUser,
  ChatComposer,
  ChatMain,
  ChatScreenGrid,
  ChatThread,
  ComposerBar,
  EstimateBanner,
  EstimateBottomRow,
  EstimateCard,
  EstimateFill,
  EstimateTopRow,
  EstimateTrack,
  FieldBlock,
  FieldHeadRow,
  FieldHint,
  FieldLabel,
  PlanRow,
  PlanRowIcon,
  RefineAside,
  SuggestionsRow,
  TypingDot,
} from './styles';

type Msg =
  | { who: 'user'; kind: 'text'; text: string }
  | { who: 'ai'; kind: 'text'; text: string }
  | { who: 'ai'; kind: 'typing' }
  | { who: 'ai'; kind: 'plan' };

function Typing() {
  return (
    <BubbleAiRow>
      <Avatar />
      <BubbleAiBody>
        <Stack gap={8}>
          {[0, 1, 2].map((i) => (
            <TypingDot key={i} $delay={i * 0.15} />
          ))}
        </Stack>
      </BubbleAiBody>
    </BubbleAiRow>
  );
}

function PlanReply({ onComplete }: { onComplete: () => void }) {
  const rows = [
    { icon: 'mappin', t: 'Palermo + Cefalù', d: 'Markets, street food, a coastal train day' },
    { icon: 'mountain', t: 'Taormina + Etna', d: 'Greek theatre, a 4x4 up the volcano' },
    { icon: 'umbrella', t: 'Ortigia, Noto + Vendicari', d: 'Baroque towns, swims off the rocks' },
  ];
  return (
    <BubbleAiRow>
      <Avatar />
      <BubbleAiBody $wide>
        <Text as="p" size={15} mb={14}>
          Got it — <strong>7 days across Sicily for two on a $2,400 budget.</strong> Here's the shape I'd suggest, west to east:
        </Text>
        <Stack direction="col" gap={8} mb={14}>
          {rows.map((r, i) => (
            <PlanRow key={i}>
              <PlanRowIcon>
                <Icon name={r.icon} size={17} />
              </PlanRowIcon>
              <div>
                <Text weight={700} size={14.5} as="div">{r.t}</Text>
                <Text muted size={13} as="div">{r.d}</Text>
              </div>
            </PlanRow>
          ))}
        </Stack>
        <EstimateBanner>
          <div>
            <Text mono size={11} letterSpacing=".06em" color="var(--olive-700)" as="div">ESTIMATED TOTAL</Text>
            <Text variant="display" size={26} lineHeight={1} as="div">
              $2,188 <Text size={14} as="span">for two</Text>
            </Text>
          </div>
          <Tag tone="olive"><Icon name="check" size={13} />$212 under budget</Tag>
        </EstimateBanner>
        <Button variant="primary" onClick={onComplete} fullWidth>
          <Icon name="layers" size={18} /> Build my full itinerary
        </Button>
        <Text muted size={12.5} mt={10} align="center" centerX as="p">You'll be able to compare flights, stays and routes next.</Text>
      </BubbleAiBody>
    </BubbleAiRow>
  );
}

const SUGGESTIONS = ['Make it cheaper', 'More time on the coast', "We don't drive", 'Add a hiking day'];

function Stepper({ value, set, min = 1, max = 9, suffix }: { value: number; set: (v: number) => void; min?: number; max?: number; suffix?: string }) {
  return (
    <Stack gap={12}>
      <Chip iconOnly onClick={() => set(Math.max(min, value - 1))}>−</Chip>
      <Text mono tabnum weight={700} size={16} align="center" minWidth={56}>{value}{suffix ? ` ${suffix}` : ''}</Text>
      <Chip iconOnly onClick={() => set(Math.min(max, value + 1))}>+</Chip>
    </Stack>
  );
}

export interface TripBrief {
  budget: number;
  nights: number;
  travelers: number;
  vibes: string[];
  pace: Pace;
}

const VIBES = ['Food & wine', 'Coast & swims', 'History', 'Hiking', 'Nightlife', 'Slow travel'];
const PACE_LABELS: Record<Pace, string> = { RELAXED: 'Relaxed', MODERATE: 'Balanced', PACKED: 'Packed' };

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <FieldBlock>
      <FieldHeadRow>
        <FieldLabel>{label}</FieldLabel>
        {hint && <FieldHint>{hint}</FieldHint>}
      </FieldHeadRow>
      {children}
    </FieldBlock>
  );
}

function RefinePanel({ brief, onChange, onComplete, submitting }: { brief: TripBrief; onChange: (b: TripBrief) => void; onComplete: () => void; submitting: boolean }) {
  const toggleVibe = (v: string) =>
    onChange({ ...brief, vibes: brief.vibes.includes(v) ? brief.vibes.filter((x) => x !== v) : [...brief.vibes, v] });
  const est = 2188;
  const withinBudget = est <= brief.budget;

  return (
    <RefineAside>
      <Stack gap={8} mb={4}>
        <Icon name="filter" size={16} color="var(--brand-600)" />
        <Text as="h3" size={16} weight={800} letterSpacing="-0.01em">Refine the brief</Text>
      </Stack>
      <Text muted size={13} as="p" mb={22}>Nudge these and the plan re-balances instantly.</Text>

      <Field label="Budget" hint={`$${brief.budget.toLocaleString()} total`}>
        <BudgetSlider
          value={brief.budget}
          min={800}
          max={6000}
          step={50}
          onChange={(v) => onChange({ ...brief, budget: v })}
          leftCaption={`$${Math.round(brief.budget / brief.travelers).toLocaleString()} pp`}
          rightCaption={`$${Math.round(brief.budget / brief.nights).toLocaleString()}/night`}
        />
      </Field>
      <Field label="Trip length">
        <Stepper value={brief.nights} set={(v) => onChange({ ...brief, nights: v })} min={3} max={14} suffix="nights" />
      </Field>
      <Field label="Travelers">
        <Stepper value={brief.travelers} set={(v) => onChange({ ...brief, travelers: v })} min={1} max={6} />
      </Field>
      <Field label="Vibe">
        <Stack gap={8} wrap>
          {VIBES.map((v) => (
            <Chip key={v} selected={brief.vibes.includes(v)} onClick={() => toggleVibe(v)}>{v}</Chip>
          ))}
        </Stack>
      </Field>
      <Field label="Pace">
        <TabBar>
          {(Object.keys(PACE_LABELS) as Pace[]).map((p) => (
            <TabBarItem key={p} grow active={brief.pace === p} onClick={() => onChange({ ...brief, pace: p })}>
              {PACE_LABELS[p]}
            </TabBarItem>
          ))}
        </TabBar>
      </Field>

      <EstimateCard>
        <EstimateTopRow>
          <Text muted size={13}>Live estimate</Text>
          <Text size={12} weight={600} color={withinBudget ? '#5E7038' : '#BF565E'}>
            {withinBudget ? 'Within budget' : `Over by $${est - brief.budget}`}
          </Text>
        </EstimateTopRow>
        <EstimateTrack>
          <EstimateFill $pct={Math.min(100, (est / brief.budget) * 100)} $over={!withinBudget} />
        </EstimateTrack>
        <EstimateBottomRow>
          <Text variant="display" size={28}>${est.toLocaleString()}</Text>
          <Text muted mono size={12}>of ${brief.budget.toLocaleString()}</Text>
        </EstimateBottomRow>
        <Button variant="primary" onClick={onComplete} disabled={submitting} fullWidth sx={{ marginTop: '14px' }}>
          {submitting ? 'Building…' : 'Build itinerary'} <Icon name="arrow" size={17} />
        </Button>
      </EstimateCard>
    </RefineAside>
  );
}

export interface ChatPageProps {
  initialDestination: string;
  onHome: () => void;
  onComplete: (brief: TripBrief) => void | Promise<void>;
}

export function ChatPage({ initialDestination, onHome, onComplete }: ChatPageProps) {
  const [msgs, setMsgs] = useState<Msg[]>([
    { who: 'ai', kind: 'text', text: "Ciao! I'm Medola. Tell me where you're dreaming of — a place, some dates, and what you can spend. I'll handle flights, stays, the day-by-day and every route in between." },
    { who: 'user', kind: 'text', text: `7 days in ${initialDestination} in mid-September. Around $2,400 for two of us. We love food, markets and swimming, and we're not renting a car.` },
    { who: 'ai', kind: 'typing' },
  ]);
  const [input, setInput] = useState('');
  const [brief, setBrief] = useState<TripBrief>({ budget: 2400, nights: 7, travelers: 2, vibes: ['Food & wine', 'Coast & swims', 'History'], pace: 'MODERATE' });
  const [submitting, setSubmitting] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setMsgs((m) => m.map((x) => (x.kind === 'typing' ? { who: 'ai', kind: 'plan' } : x)));
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [msgs]);

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setInput('');
    setMsgs((m) => [...m, { who: 'user', kind: 'text', text: t }, { who: 'ai', kind: 'typing' }]);
    setTimeout(() => {
      setMsgs((m) => m.map((x) => (x.kind === 'typing' ? { who: 'ai', kind: 'text', text: cannedReply(t) } : x)));
    }, 1100);
  };

  const handleComplete = async () => {
    setSubmitting(true);
    try {
      await onComplete(brief);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell>
      <Header
        onHome={onHome}
        center={
          <Stack gap={8}>
            <Icon name="sparkle" size={15} color="var(--brand-600)" />
            <Text muted size={13.5}>Planning <Text weight={700} color="var(--ink-900)">{initialDestination}</Text></Text>
          </Stack>
        }
        right={
          <Button variant="ghost" size="sm" onClick={handleComplete} disabled={submitting}>
            Skip to results <Icon name="arrow" size={15} />
          </Button>
        }
      />
      <ChatScreenGrid>
        <ChatMain>
          <ChatThread ref={threadRef}>
            {msgs.map((m, i) => {
              if (m.kind === 'typing') return <Typing key={i} />;
              if (m.kind === 'plan') return <PlanReply key={i} onComplete={handleComplete} />;
              if (m.who === 'user') return <BubbleUser key={i}>{m.text}</BubbleUser>;
              return (
                <BubbleAiRow key={i}>
                  <Avatar />
                  <BubbleAiBody>
                    <Text size={15}>{m.text}</Text>
                  </BubbleAiBody>
                </BubbleAiRow>
              );
            })}
          </ChatThread>
          <ChatComposer>
            <SuggestionsRow>
              {SUGGESTIONS.map((s) => (
                <Chip key={s} onClick={() => send(s)}>{s}</Chip>
              ))}
            </SuggestionsRow>
            <ComposerBar>
              <Stack flex={1}>
                <Input
                  borderless
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                  placeholder="Tell Medola to tweak anything…"
                />
              </Stack>
              <Button variant="primary" onClick={() => send()} sx={{ borderRadius: '999px', padding: '11px 18px' }}>
                <Icon name="send" size={17} />
              </Button>
            </ComposerBar>
          </ChatComposer>
        </ChatMain>
        <RefinePanel brief={brief} onChange={setBrief} onComplete={handleComplete} submitting={submitting} />
      </ChatScreenGrid>
    </AppShell>
  );
}
