import { useState } from 'react';
import { Icon } from '../../ui/Icon';
import { Logo } from '../../ui/Logo';
import { Photo } from '../../ui/Photo';
import { MODE_META } from '../../ui/modeMeta';
import { MOCK_TRIP } from '../../data/mockTrip';

function Nav({ onStart }: { onStart: () => void }) {
  return (
    <header className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 28px' }}>
      <Logo size={22} />
      <nav className="row gap-6 nav-links" style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink-700)' }}>
        <a href="#how">How it works</a>
        <a href="#routes">Routes</a>
        <a href="#apps">Local apps</a>
        <a href="#pricing">Pricing</a>
      </nav>
      <button className="btn btn-primary btn-sm" onClick={onStart}>
        Plan a trip <Icon name="arrow" size={16} />
      </button>
    </header>
  );
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div style={{ maxWidth: 150 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1 }}>{num}</div>
      <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{label}</div>
    </div>
  );
}

function Hero({ onStart }: { onStart: () => void }) {
  const [dest, setDest] = useState('Sicily, Italy');
  const [budget] = useState(2400);
  return (
    <section className="wrap hero-grid" style={{ paddingTop: 28, paddingBottom: 40 }}>
      <div className="hero-copy fade-up">
        <span className="row gap-3" style={{ alignItems: 'center', marginBottom: 22 }}>
          <span className="tag tag-terra"><Icon name="sparkle" size={14} />AI trip planner</span>
          <span className="mono" style={{ fontSize: 12.5, color: 'var(--ink-500)' }}>flights · stays · routes · itinerary</span>
        </span>
        <h1 className="display hero-h1" style={{ fontSize: 'clamp(40px, 5.4vw, 76px)', lineHeight: 1.18, marginBottom: 26, textWrap: 'balance' }}>
          <span style={{ display: 'block' }}>Plan the whole trip,</span>
          <em style={{ display: 'block', fontStyle: 'italic', color: 'var(--brand-600)', paddingBottom: '0.06em' }}>down to the bus.</em>
        </h1>
        <p style={{ fontSize: 19, lineHeight: 1.5, color: 'var(--ink-700)', maxWidth: 480, marginBottom: 30 }}>
          Tell Medola where you're going and what you can spend. It compares flights and stays, builds a day-by-day plan, and maps every route — even the local buses other apps pretend don't exist.
        </p>
        <div className="hero-search card" style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 6, maxWidth: 520, borderRadius: 'var(--r-pill)' }}>
          <span className="row gap-2" style={{ padding: '0 8px 0 14px', flex: 1, minWidth: 0 }}>
            <Icon name="mappin" size={18} style={{ color: 'var(--brand-600)', flexShrink: 0 }} />
            <input
              className="hero-input"
              value={dest}
              onChange={(e) => setDest(e.target.value)}
              style={{ border: 'none', background: 'none', outline: 'none', fontSize: 15.5, fontWeight: 600, width: '100%' }}
            />
          </span>
          <span className="vr" style={{ height: 26, alignSelf: 'center' }} />
          <span className="row gap-2" style={{ padding: '0 6px 0 12px', whiteSpace: 'nowrap' }}>
            <Icon name="wallet" size={17} style={{ color: 'var(--ink-500)' }} />
            <span className="mono tabnum" style={{ fontSize: 14.5, fontWeight: 700 }}>${budget.toLocaleString()}</span>
          </span>
          <button className="btn btn-primary" onClick={onStart} style={{ borderRadius: 'var(--r-pill)' }}>
            <Icon name="sparkle" size={17} /> Plan it
          </button>
        </div>
        <div className="row gap-5 wrapf" style={{ marginTop: 26 }}>
          <Stat num="190+" label="regions mapped to the last mile" />
          <span className="vr" style={{ height: 30 }} />
          <Stat num="12k" label="local app tips, crowd-checked" />
          <span className="vr" style={{ height: 30 }} />
          <Stat num="$0" label="to plan — pay only when you book" />
        </div>
      </div>
      <div className="hero-art fade-up" style={{ animationDelay: '.08s' }}>
        <div className="collage">
          <Photo variant="sea" caption="ortigia · syracuse" round="var(--r-lg)" className="c1" />
          <Photo variant="olive" caption="etna · slopes" round="var(--r-lg)" className="c2" />
          <Photo variant="gold" caption="noto · baroque" round="var(--r-lg)" className="c3" />
          <div className="collage-badge card" style={{ padding: '12px 14px' }}>
            <div className="row gap-2" style={{ marginBottom: 6 }}>
              <Icon name="route" size={15} style={{ color: 'var(--brand-600)' }} />
              <span className="mono" style={{ fontSize: 11, letterSpacing: '.08em', color: 'var(--ink-500)' }}>WITHIN BUDGET</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, lineHeight: 1 }}>7 days · $2,188</div>
            <div className="muted" style={{ fontSize: 12.5, marginTop: 4 }}>Palermo → Etna → Ortigia</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: 'wallet', tone: 'tag-terra', title: 'It actually fits your budget', body: 'Set a number once. Every flight, stay and experience Medola suggests is balanced against it — you watch the total update live, never blow past it.' },
  { icon: 'route', tone: 'tag-sea', title: 'Routes where others give up', body: 'A Rome2Rio that doesn\'t quit at "no routes found." We stitch regional trains, one-a-day rural buses and shared 4x4s into one honest door-to-door plan.' },
  { icon: 'calendar', tone: 'tag-gold', title: 'A day-by-day plan, not a list', body: 'Mornings, meals and transfers slotted into a realistic timeline by your pace — with the cost of each stop tallied as you go.' },
  { icon: 'layers', tone: 'tag-olive', title: 'One price, all-in', body: 'Flights and stays compared side by side in a single view. Cheapest, fastest, best value — flagged, so you stop tab-hopping.' },
];

function Features() {
  return (
    <section id="how" className="wrap" style={{ padding: '56px 28px' }}>
      <div style={{ maxWidth: 640, marginBottom: 40 }}>
        <span className="eyebrow">Why Medola</span>
        <h2 className="display" style={{ fontSize: 'clamp(34px, 4.2vw, 52px)', marginTop: 12 }}>
          Four things every other planner makes you do by hand.
        </h2>
      </div>
      <div className="feat-grid">
        {FEATURES.map((f, i) => (
          <div key={i} className="card card-pad feat-card">
            <span className={`tag ${f.tone}`} style={{ width: 42, height: 42, borderRadius: 12, justifyContent: 'center', marginBottom: 18 }}>
              <Icon name={f.icon} size={21} />
            </span>
            <h3 style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 9 }}>{f.title}</h3>
            <p className="muted" style={{ fontSize: 15, lineHeight: 1.5 }}>{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RouteHighlight({ onStart }: { onStart: () => void }) {
  const segs: Array<{ mode: keyof typeof MODE_META; a: string; b: string; d: string }> = [
    { mode: 'train', a: 'Taormina-Giardini', b: 'Catania C.le', d: '50 min' },
    { mode: 'bus', a: 'Catania (Via Caronda)', b: 'Rifugio Sapienza', d: '2h · 1×/day 08:15' },
  ];
  return (
    <section id="routes" style={{ background: 'var(--ink-900)', color: 'var(--sand-100)', padding: '72px 0', marginTop: 20 }}>
      <div className="wrap rh-grid">
        <div>
          <span className="eyebrow" style={{ color: 'var(--gold-300)' }}>The hard part, solved</span>
          <h2 className="display" style={{ fontSize: 'clamp(34px, 4.4vw, 58px)', margin: '14px 0 18px', color: 'var(--sand-50)' }}>
            "No routes found"<br />is not an answer.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--sand-200)', maxWidth: 440, marginBottom: 26 }}>
            In places like inland Sicily, the big routing apps shrug. Medola knows the once-a-day Etna bus, which station the shuttle really leaves from, and when to just split a 4x4. Real local knowledge, mapped.
          </p>
          <button className="btn" onClick={onStart} style={{ background: 'var(--gold-500)', color: 'var(--ink-900)' }}>
            <Icon name="route" size={18} /> See a live route
          </button>
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden', background: '#fff' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--sand-150)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-500)', letterSpacing: '.06em' }}>TAORMINA →</div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Mount Etna craters</div>
            </div>
            <span className="tag tag-terra">Medola pick</span>
          </div>
          <div style={{ padding: '10px 20px 18px' }}>
            {segs.map((s, i) => (
              <div key={i} className="row gap-3" style={{ padding: '12px 0', borderBottom: i < segs.length - 1 ? '1px dashed var(--sand-200)' : 'none' }}>
                <span style={{ width: 38, height: 38, borderRadius: 10, background: MODE_META[s.mode].bg, color: MODE_META[s.mode].color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name={MODE_META[s.mode].icon} size={19} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 600 }}>{s.a} <span className="muted">→ </span>{s.b}</div>
                  <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 2 }}>{s.d}</div>
                </div>
              </div>
            ))}
            <div className="row between" style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--sand-150)' }}>
              <span className="muted" style={{ fontSize: 13 }}>Door to door</span>
              <span className="row gap-3">
                <span className="mono" style={{ fontWeight: 700 }}>2h 10m</span>
                <span className="tag tag-olive">€13.40</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AppsTeaser({ onStart }: { onStart: () => void }) {
  return (
    <section id="apps" className="wrap" style={{ padding: '64px 28px' }}>
      <div className="row between wrapf" style={{ alignItems: 'flex-end', marginBottom: 32, gap: 16 }}>
        <div style={{ maxWidth: 540 }}>
          <span className="eyebrow">On-the-ground</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 50px)', marginTop: 12 }}>The apps locals actually open</h2>
          <p className="muted" style={{ fontSize: 16, marginTop: 12 }}>Mobility, delivery, trails — the right tool for each place, not a generic list. Because Google Maps doesn't know the Catania bus times.</p>
        </div>
        <button className="btn btn-ghost" onClick={onStart}>Explore all <Icon name="arrow" size={16} /></button>
      </div>
      <div className="apps-teaser-grid">
        {MOCK_TRIP.apps.map((c, i) => (
          <div key={i} className="card card-pad">
            <span className={`tag tag-${c.tone}`} style={{ width: 40, height: 40, borderRadius: 11, justifyContent: 'center', marginBottom: 14 }}>
              <Icon name={c.icon} size={20} />
            </span>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{c.cat}</h3>
            <p className="muted" style={{ fontSize: 13.5, marginBottom: 14 }}>{c.blurb}</p>
            <div className="col gap-2">
              {c.items.slice(0, 3).map((a, j) => (
                <div key={j} className="row gap-2" style={{ fontSize: 13.5 }}>
                  <Icon name={a.star ? 'star' : 'check'} size={14} style={{ color: a.star ? 'var(--gold-500)' : 'var(--olive-500)', flexShrink: 0 }} />
                  <span style={{ fontWeight: 600 }}>{a.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA({ onStart }: { onStart: () => void }) {
  return (
    <section id="pricing" className="wrap" style={{ padding: '20px 28px 80px' }}>
      <div className="card" style={{ background: 'linear-gradient(135deg, var(--brand-600), var(--terra-700) 70%, var(--sea-800))', color: '#fff', padding: 'clamp(36px, 6vw, 72px)', textAlign: 'center', border: 'none', overflow: 'hidden', position: 'relative' }}>
        <span className="eyebrow" style={{ color: 'rgba(255,255,255,.8)' }}>Free to plan</span>
        <h2 className="display" style={{ fontSize: 'clamp(36px, 5.4vw, 68px)', margin: '14px 0 16px' }}>Where are you going?</h2>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,.9)', maxWidth: 460, margin: '0 auto 28px' }}>Start with one sentence. Have a full, bookable, on-budget trip in minutes.</p>
        <button className="btn btn-lg" onClick={onStart} style={{ background: '#fff', color: 'var(--brand-700)' }}>
          <Icon name="sparkle" size={19} /> Plan my trip free
        </button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--sand-200)', padding: '32px 0' }}>
      <div className="wrap row between wrapf" style={{ gap: 16 }}>
        <Logo size={19} />
        <span className="muted mono" style={{ fontSize: 12 }}>© 2026 Medola · plan · compare · go</span>
        <span className="row gap-5 muted" style={{ fontSize: 13.5 }}>
          <a href="#">Privacy</a> <a href="#">Terms</a> <a href="#">Support</a>
        </span>
      </div>
    </footer>
  );
}

export function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="landing fade-in">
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
