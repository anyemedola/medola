import { useState, type ReactNode } from 'react';
import { Icon } from '../../ui/Icon';
import { Photo } from '../../ui/Photo';
import { Rating } from '../../ui/Rating';
import { MODE_META, type TransportModeIcon } from '../../ui/modeMeta';
import type { FlightOption, LocalAppCategory, RouteJourney, RouteOption, RouteSegment, StayOption, TripView } from '../../types/trip';

export function SectionHead({ eyebrow, title, sub, right }: { eyebrow?: string; title: string; sub?: string; right?: ReactNode }) {
  return (
    <div className="row between wrapf" style={{ gap: 12, marginBottom: 20, alignItems: 'flex-end' }}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="display" style={{ fontSize: 38, marginTop: 8, lineHeight: 1.05 }}>{title}</h1>
        {sub && <p className="muted" style={{ fontSize: 15, marginTop: 8, maxWidth: 560 }}>{sub}</p>}
      </div>
      {right}
    </div>
  );
}

/* ---------------- PRICES ---------------- */
function FlightRow({ f, selected, onSelect }: { f: FlightOption; selected: boolean; onSelect: () => void }) {
  return (
    <div className="card" style={{ padding: 18, borderColor: selected ? 'var(--brand-500)' : 'var(--sand-200)', boxShadow: selected ? '0 0 0 3px var(--brand-100)' : 'var(--sh-sm)', transition: 'all .15s' }}>
      <div className="flight-row">
        <div>
          <div className="row gap-2" style={{ marginBottom: 6 }}>
            <span style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--sand-100)', border: '1px solid var(--sand-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700 }}>{f.code}</span>
            <span style={{ fontWeight: 700, fontSize: 14.5 }}>{f.airline}</span>
          </div>
          <span className={`tag ${f.tagClass}`}>{f.tag}</span>
        </div>
        <div>
          <div className="row gap-4" style={{ alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{f.fromTime}</div>
              <div className="muted mono" style={{ fontSize: 11.5 }}>{f.from}</div>
            </div>
            <div style={{ flex: 1, minWidth: 70, textAlign: 'center' }}>
              <div className="muted mono" style={{ fontSize: 11 }}>{f.dur}</div>
              <div style={{ height: 2, background: 'var(--sand-200)', margin: '5px 0', position: 'relative' }}>
                <span style={{ position: 'absolute', right: 0, top: -3, color: 'var(--brand-500)' }}><Icon name="plane" size={14} /></span>
              </div>
              <div className="muted" style={{ fontSize: 11.5 }}>{f.stopLabel}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{f.toTime}</div>
              <div className="muted mono" style={{ fontSize: 11.5 }}>{f.to}</div>
            </div>
          </div>
          <div className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>{f.note} · {f.bag}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, lineHeight: 1 }}>${f.price}</div>
          <div className="muted" style={{ fontSize: 11.5, marginBottom: 10 }}>per person</div>
          <button className={`btn ${selected ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={onSelect} style={{ width: '100%' }}>
            {selected ? (<><Icon name="check" size={15} />Selected</>) : 'Select'}
          </button>
        </div>
      </div>
    </div>
  );
}

function StayCard({ s, selected, onSelect }: { s: StayOption; selected: boolean; onSelect: () => void }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden', borderColor: selected ? 'var(--brand-500)' : 'var(--sand-200)', boxShadow: selected ? '0 0 0 3px var(--brand-100)' : 'var(--sh-sm)' }}>
      <Photo variant={s.photo} caption={s.city.toLowerCase()} style={{ height: 130 }}>
        <span className={`tag ${s.tagClass}`} style={{ position: 'absolute', top: 12, left: 12, zIndex: 3 }}>{s.tag}</span>
      </Photo>
      <div style={{ padding: 16 }}>
        <div className="row between" style={{ marginBottom: 2 }}>
          <span style={{ fontWeight: 700, fontSize: 16 }}>{s.name}</span>
          <Rating value={s.rating} />
        </div>
        <div className="muted" style={{ fontSize: 13 }}>{s.type} · {s.area}</div>
        <div className="muted mono" style={{ fontSize: 11.5, marginTop: 2 }}>{s.reviews} reviews</div>
        <div className="row wrapf gap-2" style={{ margin: '12px 0' }}>
          {s.perks.map((p, i) => <span key={i} className="tag tag-sand" style={{ fontWeight: 500 }}>{p}</span>)}
        </div>
        <div className="row between" style={{ alignItems: 'flex-end', borderTop: '1px solid var(--sand-150)', paddingTop: 12 }}>
          <div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 26 }}>${s.perNight}</span>
            <span className="muted" style={{ fontSize: 12.5 }}> /night · {s.nights} nights</span>
            <div className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-700)', marginTop: 2 }}>${s.perNight * s.nights} total</div>
          </div>
          <button className={`btn ${selected ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={onSelect}>{selected ? 'Selected' : 'Select'}</button>
        </div>
      </div>
    </div>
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
        right={<span className="tag tag-olive" style={{ padding: '8px 14px', fontSize: 13 }}><Icon name="shield" size={14} />Prices live · {trip.trip.start}</span>}
      />
      <div className="row gap-3" style={{ marginBottom: 14 }}>
        <Icon name="plane" size={18} style={{ color: 'var(--brand-600)' }} />
        <h2 style={{ fontSize: 19, fontWeight: 800 }}>Flights</h2>
        <span className="muted" style={{ fontSize: 13.5 }}>{trip.trip.origin} → {trip.trip.dest} · {trip.trip.start}</span>
      </div>
      <div className="col gap-3" style={{ marginBottom: 36 }}>
        {trip.flights.map((f) => <FlightRow key={f.id} f={f} selected={flight === f.id} onSelect={() => setFlight(f.id)} />)}
      </div>
      <div className="row gap-3" style={{ marginBottom: 14 }}>
        <Icon name="bed" size={18} style={{ color: 'var(--brand-600)' }} />
        <h2 style={{ fontSize: 19, fontWeight: 800 }}>Stays</h2>
        <span className="muted" style={{ fontSize: 13.5 }}>{trip.stays.length} bases · {trip.trip.nights} nights</span>
      </div>
      <div className="stay-grid">
        {trip.stays.map((s) => <StayCard key={s.id} s={s} selected={!!stays[s.id]} onSelect={() => setStays((p) => ({ ...p, [s.id]: !p[s.id] }))} />)}
      </div>
    </div>
  );
}

/* ---------------- ROUTES ---------------- */
function Segment({ s, last }: { s: RouteSegment; last: boolean }) {
  const m = MODE_META[(s.mode as TransportModeIcon)] || MODE_META.walk;
  return (
    <div className="row gap-3" style={{ alignItems: 'stretch' }}>
      <div className="col" style={{ alignItems: 'center' }}>
        <span style={{ width: 40, height: 40, borderRadius: 11, background: m.bg, color: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={m.icon} size={20} />
        </span>
        {!last && <span style={{ width: 2, flex: 1, background: 'var(--sand-200)', margin: '4px 0', minHeight: 14 }} />}
      </div>
      <div style={{ paddingBottom: last ? 0 : 16, flex: 1 }}>
        <div className="row between wrapf" style={{ gap: 6 }}>
          <span style={{ fontWeight: 700, fontSize: 14.5 }}>{s.line}</span>
          <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-600)' }}>{s.dur}</span>
        </div>
        <div style={{ fontSize: 13.5, color: 'var(--ink-700)', marginTop: 1 }}>{s.from} <span className="muted">→</span> {s.to}</div>
        <div className="muted" style={{ fontSize: 12.5, marginTop: 3 }}>{s.detail}</div>
      </div>
    </div>
  );
}

function RouteCard({ r, open, onToggle }: { r: RouteOption; open: boolean; onToggle: () => void }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden', borderColor: open ? 'var(--brand-500)' : 'var(--sand-200)' }}>
      <button onClick={onToggle} style={{ width: '100%', textAlign: 'left', padding: '16px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <div className="row gap-2" style={{ marginBottom: 4 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>{r.label}</span>
            <span className={`tag ${r.badgeClass}`}>{r.badge}</span>
          </div>
          <div className="row gap-3 muted" style={{ fontSize: 12.5 }}>
            <span className="mono">{r.co2}</span>
            <span>{r.segments.length} legs</span>
          </div>
        </div>
        <div className="row gap-3" style={{ alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <div className="mono" style={{ fontWeight: 700, fontSize: 15 }}>{r.total}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--brand-600)' }}>{r.price}</div>
          </div>
          <span style={{ transition: 'transform .2s', transform: open ? 'rotate(90deg)' : 'none', color: 'var(--ink-400)' }}><Icon name="chevron" size={18} /></span>
        </div>
      </button>
      {open && (
        <div style={{ padding: '4px 18px 18px', borderTop: '1px solid var(--sand-150)' }}>
          <div style={{ paddingTop: 14 }}>
            {r.segments.map((s, i) => <Segment key={i} s={s} last={i === r.segments.length - 1} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function Journey({ data, dark }: { data: RouteJourney; dark?: boolean }) {
  const [open, setOpen] = useState<string | null>(data.options[0]?.id ?? null);
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden', background: dark ? 'var(--ink-900)' : '#fff', border: dark ? 'none' : 'var(--border)' }}>
      <div style={{ padding: '18px 20px', borderBottom: dark ? '1px solid rgba(255,255,255,.1)' : '1px solid var(--sand-150)' }}>
        {dark && <span className="tag tag-gold" style={{ marginBottom: 10 }}><Icon name="sparkle" size={13} />Where Rome2Rio gives up</span>}
        <div className="row gap-3" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: dark ? 'var(--sand-50)' : 'var(--ink-900)' }}>{data.from}</span>
          <Icon name="arrow" size={20} style={{ color: dark ? 'var(--gold-300)' : 'var(--brand-500)' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: dark ? 'var(--sand-50)' : 'var(--ink-900)' }}>{data.to}</span>
          {data.dist && <span className="muted mono" style={{ fontSize: 12.5, color: dark ? 'var(--sand-300)' : 'var(--ink-500)' }}>· {data.dist}</span>}
        </div>
        {data.why && <p style={{ fontSize: 14.5, color: 'var(--sand-200)', marginTop: 10, maxWidth: 620 }}>{data.why}</p>}
      </div>
      <div style={{ padding: 16, background: dark ? 'rgba(255,255,255,.04)' : 'transparent' }}>
        <div className="col gap-3">
          {data.options.map((r) => <RouteCard key={r.id} r={r} open={open === r.id} onToggle={() => setOpen(open === r.id ? null : r.id)} />)}
        </div>
      </div>
    </div>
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
      <div className="card" style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 26, maxWidth: 620, flexWrap: 'wrap' }}>
        <span className="row gap-2" style={{ padding: '0 10px', flex: 1, minWidth: 120 }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--olive-500)' }} />
          <span style={{ fontWeight: 600, fontSize: 14.5 }}>{trip.routes.primary.from}</span>
        </span>
        <Icon name="arrow" size={16} style={{ color: 'var(--ink-400)' }} />
        <span className="row gap-2" style={{ padding: '0 10px', flex: 1, minWidth: 120 }}>
          <Icon name="mappin" size={14} style={{ color: 'var(--brand-600)' }} />
          <span style={{ fontWeight: 600, fontSize: 14.5 }}>{trip.routes.primary.to}</span>
        </span>
        <button className="btn btn-primary btn-sm" style={{ borderRadius: 'var(--r-pill)' }}><Icon name="search" size={15} />Find routes</button>
      </div>
      <Journey data={trip.routes.primary} />
      <div style={{ height: 22 }} />
      <Journey data={trip.routes.tricky} dark />
    </div>
  );
}

/* ---------------- APPS ---------------- */
function AppsCategoryCard({ c }: { c: LocalAppCategory }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="row gap-3" style={{ padding: '16px 18px', borderBottom: '1px solid var(--sand-150)', background: `var(--${c.tone}-100)` }}>
        <span style={{ width: 40, height: 40, borderRadius: 11, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: `var(--${c.tone}-700, var(--ink-900))` }}>
          <Icon name={c.icon} size={20} />
        </span>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16 }}>{c.cat}</div>
          <div className="muted" style={{ fontSize: 13 }}>{c.blurb}</div>
        </div>
      </div>
      <div style={{ padding: '6px 18px 14px' }}>
        {c.items.map((a, j) => (
          <div key={j} className="row gap-3" style={{ padding: '12px 0', borderBottom: j < c.items.length - 1 ? '1px solid var(--sand-100)' : 'none', alignItems: 'flex-start' }}>
            <span style={{ width: 26, flexShrink: 0, display: 'flex', justifyContent: 'center', paddingTop: 2, color: a.star ? 'var(--gold-500)' : 'var(--olive-500)' }}>
              <Icon name={a.star ? 'star' : 'check'} size={16} fill={a.star ? 'current' : 'none'} />
            </span>
            <div style={{ flex: 1 }}>
              <div className="row between wrapf" style={{ gap: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 14.5 }}>{a.name}</span>
                <span className="tag tag-sand" style={{ fontWeight: 600 }}>{a.best}</span>
              </div>
              <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>{a.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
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
      <div className="apps-grid">
        {trip.apps.map((c, i) => <AppsCategoryCard key={i} c={c} />)}
      </div>
    </div>
  );
}
