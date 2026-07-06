import type { TripApiResponse } from '../types/api';
import type { BudgetLine, ItineraryDay, RouteOption, TripView } from '../types/trip';
import { MOCK_TRIP } from '../data/mockTrip';

const BUDGET_COLOR: Record<string, string> = {
  FLIGHTS: 'var(--sea-500)',
  STAYS: 'var(--terra-500)',
  FOOD: 'var(--gold-500)',
  TRANSPORT: 'var(--olive-500)',
  EXPERIENCES: 'var(--sea-700)',
};
const BUDGET_ICON: Record<string, string> = {
  FLIGHTS: 'plane',
  STAYS: 'bed',
  FOOD: 'utensils',
  TRANSPORT: 'bus',
  EXPERIENCES: 'ticket',
};
const BUDGET_LABEL: Record<string, string> = {
  FLIGHTS: 'Flights',
  STAYS: 'Stays',
  FOOD: 'Food',
  TRANSPORT: 'Transport',
  EXPERIENCES: 'Experiences',
};

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m.toString().padStart(2, '0')}m` : `${m}m`;
}

/**
 * Maps the backend's TripApiResponse into the UI's TripView.
 *
 * The backend only scores flight/stay options (id + Cheapest/Fastest/BestValue
 * label) — it has no endpoint yet for full fare/listing details — so this
 * keeps the demo dataset's flight and stay cards as presentation detail and
 * overlays every field the API *does* provide (budget, itinerary, routes,
 * warnings, trip dates). Once the backend exposes full flight/stay payloads,
 * extend this function instead of the pages that consume TripView.
 */
export function adaptTripResponse(api: TripApiResponse): TripView {
  const lines: BudgetLine[] = api.budget.lines.map((l) => ({
    key: BUDGET_LABEL[l.category] ?? l.category,
    value: l.spent,
    color: BUDGET_COLOR[l.category] ?? 'var(--ink-500)',
    icon: BUDGET_ICON[l.category] ?? 'wallet',
  }));

  const itinerary: ItineraryDay[] = api.itinerary.map((d, i) => ({
    day: d.day,
    date: d.date,
    city: d.city,
    base: d.base,
    photo: (['terra', 'sea', 'olive', 'gold'] as const)[i % 4],
    caption: d.city.toLowerCase(),
    summary: d.summary ?? '',
    spend: d.items.reduce((sum, it) => sum + it.cost, 0),
    items: d.items.map((it) => ({
      time: it.time,
      icon: it.kind === 'TRANSFER' ? 'bus' : 'sparkle',
      title: it.title,
      note: it.note ?? '',
      cost: it.cost,
      tag: it.tag ?? (it.kind === 'TRANSFER' ? 'Transit' : 'Experience'),
      tagClass: it.kind === 'TRANSFER' ? 'tag-olive' : 'tag-gold',
    })),
  }));

  const routeOptions: RouteOption[] = api.routes.map((r) => ({
    id: r.id,
    label: r.label,
    badge: '',
    badgeClass: 'tag-sea',
    total: formatDuration(r.totalDurationMinutes),
    price: `${r.price.currency} ${r.price.amount}`,
    co2: '',
    segments: r.segments.map((s) => ({
      mode: s.mode,
      line: s.line,
      from: s.from,
      to: s.to,
      dur: formatDuration(s.durationMinutes),
      detail: s.detail ?? '',
    })),
  }));

  return {
    trip: {
      ...MOCK_TRIP.trip,
      id: api.tripId,
      origin: api.origin,
      dest: api.destination,
      start: api.startDate,
      end: api.endDate,
      travelers: api.travelers,
      pace: api.pace,
      style: api.interests.length ? api.interests : MOCK_TRIP.trip.style,
    },
    budget: {
      total: api.budget.total.amount,
      spent: lines.reduce((sum, l) => sum + l.value, 0),
      lines: lines.length ? lines : MOCK_TRIP.budget.lines,
    },
    flights: MOCK_TRIP.flights,
    stays: MOCK_TRIP.stays,
    itinerary: itinerary.length ? itinerary : MOCK_TRIP.itinerary,
    routes: routeOptions.length
      ? {
          primary: {
            from: routeOptions[0].segments[0]?.from ?? MOCK_TRIP.routes.primary.from,
            to: routeOptions[0].segments[routeOptions[0].segments.length - 1]?.to ?? MOCK_TRIP.routes.primary.to,
            dist: '',
            options: routeOptions,
          },
          tricky: MOCK_TRIP.routes.tricky,
        }
      : MOCK_TRIP.routes,
    apps: MOCK_TRIP.apps,
    warnings: api.warnings,
  };
}
