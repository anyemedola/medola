import { useRef, useState, createRef } from 'react';
import { Icon } from '../../ui/Icon';
import { Photo } from '../../ui/Photo';
import { AppTopbar } from '../../layout/AppTopbar';
import type { ItineraryDay, TripView } from '../../types/trip';
import { PricesView, RoutesView, AppsView } from './WorkspaceTabs';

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
    <div className="card" style={{ padding: 18, marginBottom: 18 }}>
      <div className="row between" style={{ marginBottom: 4 }}>
        <span className="muted" style={{ fontSize: 13 }}>Trip total</span>
        <span className="tag tag-olive">${total - spent} left</span>
      </div>
      <div className="row" style={{ alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 34 }}>${spent.toLocaleString()}</span>
        <span className="muted mono" style={{ fontSize: 12.5 }}>/ ${total.toLocaleString()}</span>
      </div>
      <div style={{ display: 'flex', height: 10, borderRadius: 999, overflow: 'hidden', marginBottom: 14, background: 'var(--sand-150)' }}>
        {lines.map((l, i) => <div key={i} style={{ width: `${(l.value / total) * 100}%`, background: l.color }} />)}
      </div>
      <div className="col gap-2">
        {lines.map((l, i) => (
          <div key={i} className="row between" style={{ fontSize: 13 }}>
            <span className="row gap-2">
              <span style={{ width: 9, height: 9, borderRadius: 3, background: l.color }} />
              {l.key}
            </span>
            <span className="mono tabnum" style={{ fontWeight: 700 }}>${l.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TripRail({ trip, tab, onJumpDay, activeDay }: { trip: TripView; tab: TabId; onJumpDay: (day: number) => void; activeDay: number }) {
  const t = trip.trip;
  return (
    <aside className="ws-rail">
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 18 }}>
        <Photo variant="sea" caption={`${t.dest.toLowerCase()} · trip overview`} style={{ height: 96 }} />
        <div style={{ padding: 16 }}>
          <div className="row gap-2" style={{ marginBottom: 8 }}>
            <Icon name="mappin" size={16} style={{ color: 'var(--brand-600)' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>{t.dest}</span>
          </div>
          <div className="col gap-2" style={{ fontSize: 13 }}>
            <div className="row gap-2 muted"><Icon name="calendar" size={14} />{t.start} – {t.end}, {t.year} · {t.nights} nights</div>
            <div className="row gap-2 muted"><Icon name="users" size={14} />{t.travelers} travelers · from {t.origin}</div>
            <div className="row gap-2 muted"><Icon name="sparkle" size={14} />{t.style.join(' · ')}</div>
          </div>
        </div>
      </div>
      <BudgetRail trip={trip} />
      {tab === 'itinerary' && (
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '.1em', color: 'var(--ink-500)', margin: '4px 0 10px 4px' }}>JUMP TO DAY</div>
          <div className="col gap-2">
            {trip.itinerary.map((d) => (
              <button
                key={d.day}
                onClick={() => onJumpDay(d.day)}
                className="row gap-3"
                style={{ textAlign: 'left', padding: '9px 11px', borderRadius: 11, background: activeDay === d.day ? 'var(--brand-100)' : 'transparent', transition: 'background .15s' }}
              >
                <span className="mono" style={{ fontWeight: 700, fontSize: 13, color: 'var(--brand-600)', width: 24 }}>D{d.day}</span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-800)' }}>{d.city}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

function DayCard({ d, refEl }: { d: ItineraryDay; refEl: React.RefObject<HTMLDivElement> }) {
  return (
    <section ref={refEl} data-screen-label={`Day ${d.day}`} style={{ marginBottom: 30 }}>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', minHeight: 132 }} className="daycard-grid">
          <Photo variant={d.photo} caption={d.caption} className="daycard-photo" />
          <div style={{ padding: '18px 20px' }}>
            <div className="row between wrapf" style={{ gap: 8, marginBottom: 6 }}>
              <div className="row gap-3" style={{ alignItems: 'baseline' }}>
                <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--brand-600)', letterSpacing: '.06em' }}>DAY {d.day}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 27, lineHeight: 1 }}>{d.city}</span>
              </div>
              <span className="row gap-2 muted mono" style={{ fontSize: 12 }}><Icon name="calendar" size={13} />{d.date}</span>
            </div>
            <p className="muted" style={{ fontSize: 14.5, maxWidth: 560 }}>{d.summary}</p>
            <div className="row gap-3" style={{ marginTop: 10 }}>
              <span className="tag tag-sand"><Icon name="bed" size={13} />{d.base}</span>
              <span className="tag tag-gold">${d.spend} planned</span>
            </div>
          </div>
        </div>
        <div style={{ padding: '8px 20px 18px' }}>
          {d.items.map((it, i) => (
            <div key={i} className="timeline-item" style={{ paddingTop: 12 }}>
              <div className="timeline-line">
                <span className="mono" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-500)', marginBottom: 6 }}>{it.time}</span>
                <span className="timeline-dot" style={{ background: 'var(--sand-100)', border: '1px solid var(--sand-200)', color: 'var(--brand-600)' }}><Icon name={it.icon} size={16} /></span>
                {i < d.items.length - 1 && <span className="timeline-rail" />}
              </div>
              <div style={{ paddingBottom: 6, flex: 1 }}>
                <div className="row between wrapf" style={{ gap: 6 }}>
                  <span style={{ fontSize: 15, fontWeight: 700 }}>{it.title}</span>
                  <span className="row gap-2">
                    <span className={`tag ${it.tagClass}`}>{it.tag}</span>
                    <span className="mono tabnum" style={{ fontSize: 13, fontWeight: 700, color: it.cost ? 'var(--ink-900)' : 'var(--olive-600)' }}>{it.cost ? `$${it.cost}` : 'free'}</span>
                  </span>
                </div>
                <div className="muted" style={{ fontSize: 13.5, marginTop: 2 }}>{it.note}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ItineraryView({ trip, dayRefs }: { trip: TripView; dayRefs: React.RefObject<HTMLDivElement>[] }) {
  const totalSpend = trip.itinerary.reduce((a, d) => a + d.spend, 0);
  return (
    <div>
      <div className="row between wrapf" style={{ gap: 12, marginBottom: 22 }}>
        <div>
          <span className="eyebrow">Your itinerary</span>
          <h1 className="display" style={{ fontSize: 40, marginTop: 8 }}>{trip.itinerary.length} days, {trip.trip.dest}</h1>
        </div>
        <div className="row gap-3">
          <span className="tag tag-olive" style={{ fontSize: 13, padding: '8px 14px' }}><Icon name="wallet" size={14} />${totalSpend} on-the-ground</span>
          <button className="btn btn-ghost btn-sm"><Icon name="refresh" size={15} />Re-balance</button>
        </div>
      </div>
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
    <div className="app-shell">
      <AppTopbar
        onHome={onHome}
        center={
          <div className="app-tabs">
            {WS_TABS.map((t) => (
              <button key={t.id} className={`app-tab${tab === t.id ? ' on' : ''}`} onClick={() => setTab(t.id)}>
                <Icon name={t.icon} size={16} /><span>{t.label}</span>
              </button>
            ))}
          </div>
        }
        right={
          <>
            <span className="tag tag-olive" style={{ padding: '8px 13px' }}>${trip.budget.spent.toLocaleString()} / ${trip.budget.total.toLocaleString()}</span>
            <button className="btn btn-primary btn-sm"><Icon name="check" size={15} />Book trip</button>
          </>
        }
      />
      <div className="ws">
        <TripRail trip={trip} tab={tab} onJumpDay={jumpDay} activeDay={activeDay} />
        <div className="ws-body" ref={bodyRef}>
          {tab === 'itinerary' && <ItineraryView trip={trip} dayRefs={dayRefs} />}
          {tab === 'prices' && <PricesView trip={trip} />}
          {tab === 'routes' && <RoutesView trip={trip} />}
          {tab === 'apps' && <AppsView trip={trip} />}
        </div>
      </div>
    </div>
  );
}
