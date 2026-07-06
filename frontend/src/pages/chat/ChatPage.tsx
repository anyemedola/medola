import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../../ui/Icon';
import { AppTopbar } from '../../layout/AppTopbar';
import { Avatar } from '../../layout/Avatar';
import type { Pace } from '../../types/api';
import { cannedReply } from './cannedReply';

type Msg =
  | { who: 'user'; kind: 'text'; text: string }
  | { who: 'ai'; kind: 'text'; text: string }
  | { who: 'ai'; kind: 'typing' }
  | { who: 'ai'; kind: 'plan' };

function Typing() {
  return (
    <div className="bubble bubble-ai">
      <Avatar />
      <div className="bubble-ai-body row gap-2" style={{ padding: '16px 18px' }}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--ink-400)',
              animation: 'dotpulse 1.1s infinite',
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function PlanReply({ onComplete }: { onComplete: () => void }) {
  const rows = [
    { icon: 'mappin', t: 'Palermo + Cefalù', d: 'Markets, street food, a coastal train day' },
    { icon: 'mountain', t: 'Taormina + Etna', d: 'Greek theatre, a 4x4 up the volcano' },
    { icon: 'umbrella', t: 'Ortigia, Noto + Vendicari', d: 'Baroque towns, swims off the rocks' },
  ];
  return (
    <div className="bubble bubble-ai">
      <Avatar />
      <div className="bubble-ai-body" style={{ width: '100%', maxWidth: 560 }}>
        <p style={{ fontSize: 15, marginBottom: 14 }}>
          Got it — <strong>7 days across Sicily for two on a $2,400 budget.</strong> Here's the shape I'd suggest, west to east:
        </p>
        <div className="col gap-2" style={{ marginBottom: 14 }}>
          {rows.map((r, i) => (
            <div key={i} className="row gap-3" style={{ padding: '10px 12px', background: 'var(--sand-100)', borderRadius: 12 }}>
              <span style={{ width: 32, height: 32, borderRadius: 9, background: '#fff', border: '1px solid var(--sand-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-600)', flexShrink: 0 }}>
                <Icon name={r.icon} size={17} />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{r.t}</div>
                <div className="muted" style={{ fontSize: 13 }}>{r.d}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="row between" style={{ padding: '12px 14px', background: 'var(--olive-100)', borderRadius: 12, marginBottom: 16 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '.06em', color: 'var(--olive-700)' }}>ESTIMATED TOTAL</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1 }}>
              $2,188 <span className="muted" style={{ fontSize: 14, fontFamily: 'var(--font-sans)' }}>for two</span>
            </div>
          </div>
          <span className="tag tag-olive"><Icon name="check" size={13} />$212 under budget</span>
        </div>
        <button className="btn btn-primary" onClick={onComplete} style={{ width: '100%' }}>
          <Icon name="layers" size={18} /> Build my full itinerary
        </button>
        <p className="muted" style={{ fontSize: 12.5, marginTop: 10, textAlign: 'center' }}>You'll be able to compare flights, stays and routes next.</p>
      </div>
    </div>
  );
}

const SUGGESTIONS = ['Make it cheaper', 'More time on the coast', "We don't drive", 'Add a hiking day'];

function Stepper({ value, set, min = 1, max = 9, suffix }: { value: number; set: (v: number) => void; min?: number; max?: number; suffix?: string }) {
  return (
    <div className="row gap-3" style={{ alignItems: 'center' }}>
      <button className="chip" onClick={() => set(Math.max(min, value - 1))} style={{ width: 34, height: 34, padding: 0, justifyContent: 'center', borderRadius: 9 }}>−</button>
      <span className="mono tabnum" style={{ fontWeight: 700, fontSize: 16, minWidth: 56, textAlign: 'center' }}>{value}{suffix ? ` ${suffix}` : ''}</span>
      <button className="chip" onClick={() => set(Math.min(max, value + 1))} style={{ width: 34, height: 34, padding: 0, justifyContent: 'center', borderRadius: 9 }}>+</button>
    </div>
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

function RefinePanel({ brief, onChange, onComplete, submitting }: { brief: TripBrief; onChange: (b: TripBrief) => void; onComplete: () => void; submitting: boolean }) {
  const toggleVibe = (v: string) =>
    onChange({ ...brief, vibes: brief.vibes.includes(v) ? brief.vibes.filter((x) => x !== v) : [...brief.vibes, v] });
  const est = 2188;

  const Field = ({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) => (
    <div style={{ marginBottom: 22 }}>
      <div className="row between" style={{ marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: 'var(--ink-700)' }}>{label}</span>
        {hint && <span className="mono" style={{ fontSize: 12, color: 'var(--ink-500)' }}>{hint}</span>}
      </div>
      {children}
    </div>
  );

  return (
    <aside className="chat-refine">
      <div className="row gap-2" style={{ marginBottom: 4 }}>
        <Icon name="filter" size={16} style={{ color: 'var(--brand-600)' }} />
        <h3 style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em' }}>Refine the brief</h3>
      </div>
      <p className="muted" style={{ fontSize: 13, marginBottom: 22 }}>Nudge these and the plan re-balances instantly.</p>

      <Field label="Budget" hint={`$${brief.budget.toLocaleString()} total`}>
        <input
          type="range"
          className="slider"
          min={800}
          max={6000}
          step={50}
          value={brief.budget}
          onChange={(e) => onChange({ ...brief, budget: +e.target.value })}
        />
        <div className="row between" style={{ marginTop: 8 }}>
          <span className="muted mono" style={{ fontSize: 11.5 }}>${Math.round(brief.budget / brief.travelers).toLocaleString()} pp</span>
          <span className="muted mono" style={{ fontSize: 11.5 }}>${Math.round(brief.budget / brief.nights).toLocaleString()}/night</span>
        </div>
      </Field>
      <Field label="Trip length">
        <Stepper value={brief.nights} set={(v) => onChange({ ...brief, nights: v })} min={3} max={14} suffix="nights" />
      </Field>
      <Field label="Travelers">
        <Stepper value={brief.travelers} set={(v) => onChange({ ...brief, travelers: v })} min={1} max={6} />
      </Field>
      <Field label="Vibe">
        <div className="row wrapf gap-2">
          {VIBES.map((v) => (
            <button key={v} className={`chip${brief.vibes.includes(v) ? ' on' : ''}`} onClick={() => toggleVibe(v)}>{v}</button>
          ))}
        </div>
      </Field>
      <Field label="Pace">
        <div className="row gap-2" style={{ background: 'var(--sand-150)', padding: 4, borderRadius: 'var(--r-pill)' }}>
          {(Object.keys(PACE_LABELS) as Pace[]).map((p) => (
            <button key={p} onClick={() => onChange({ ...brief, pace: p })} className={`app-tab${brief.pace === p ? ' on' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>
              {PACE_LABELS[p]}
            </button>
          ))}
        </div>
      </Field>

      <div className="card" style={{ padding: 16, background: '#fff', marginTop: 4 }}>
        <div className="row between" style={{ marginBottom: 10 }}>
          <span className="muted" style={{ fontSize: 13 }}>Live estimate</span>
          <span className={`tag ${est <= brief.budget ? 'tag-olive' : 'tag-terra'}`}>
            {est <= brief.budget ? 'Within budget' : `Over by $${est - brief.budget}`}
          </span>
        </div>
        <div style={{ height: 8, borderRadius: 999, background: 'var(--sand-150)', overflow: 'hidden', marginBottom: 10 }}>
          <div style={{ width: `${Math.min(100, (est / brief.budget) * 100)}%`, height: '100%', background: est <= brief.budget ? 'var(--olive-500)' : 'var(--terra-500)', borderRadius: 999, transition: 'width .3s ease' }} />
        </div>
        <div className="row between" style={{ alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 28 }}>${est.toLocaleString()}</span>
          <span className="muted mono" style={{ fontSize: 12 }}>of ${brief.budget.toLocaleString()}</span>
        </div>
        <button className="btn btn-primary" onClick={onComplete} disabled={submitting} style={{ width: '100%', marginTop: 14 }}>
          {submitting ? 'Building…' : 'Build itinerary'} <Icon name="arrow" size={17} />
        </button>
      </div>
    </aside>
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
    <div className="app-shell">
      <AppTopbar
        onHome={onHome}
        center={
          <span className="row gap-2 muted" style={{ fontSize: 13.5 }}>
            <Icon name="sparkle" size={15} style={{ color: 'var(--brand-600)' }} />
            Planning <strong style={{ color: 'var(--ink-900)' }}>{initialDestination}</strong>
          </span>
        }
        right={
          <button className="btn btn-ghost btn-sm" onClick={handleComplete} disabled={submitting}>
            Skip to results <Icon name="arrow" size={15} />
          </button>
        }
      />
      <div className="chat-screen">
        <div className="chat-main">
          <div className="chat-thread" ref={threadRef}>
            {msgs.map((m, i) => {
              if (m.kind === 'typing') return <Typing key={i} />;
              if (m.kind === 'plan') return <PlanReply key={i} onComplete={handleComplete} />;
              if (m.who === 'user') return <div key={i} className="bubble bubble-user">{m.text}</div>;
              return (
                <div key={i} className="bubble bubble-ai">
                  <Avatar />
                  <div className="bubble-ai-body" style={{ fontSize: 15 }}>{m.text}</div>
                </div>
              );
            })}
          </div>
          <div className="chat-composer">
            <div className="row wrapf gap-2" style={{ marginBottom: 12 }}>
              {SUGGESTIONS.map((s) => (
                <button key={s} className="chip" onClick={() => send(s)}>{s}</button>
              ))}
            </div>
            <div className="row gap-2" style={{ background: '#fff', border: '1px solid var(--sand-200)', borderRadius: 'var(--r-pill)', padding: 6, boxShadow: 'var(--sh-sm)' }}>
              <input
                className="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Tell Medola to tweak anything…"
                style={{ border: 'none', boxShadow: 'none', background: 'none', flex: 1 }}
              />
              <button className="btn btn-primary" onClick={() => send()} style={{ borderRadius: 'var(--r-pill)', padding: '11px 18px' }}>
                <Icon name="send" size={17} />
              </button>
            </div>
          </div>
        </div>
        <RefinePanel brief={brief} onChange={setBrief} onComplete={handleComplete} submitting={submitting} />
      </div>
    </div>
  );
}
