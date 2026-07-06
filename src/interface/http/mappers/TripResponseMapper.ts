import { Trip } from '../../../domain/entities/Trip';
import { BudgetCategory } from '../../../domain/entities/Budget';
import { TransportMode } from '../../../domain/entities/TransportOption';
import { RouteSource } from '../../../domain/entities/Route';
import { ScoredOption } from '../../../application/dto/TripPlanResponse';
import { ScoreLabel } from '../../../domain/services/strategies/OptionScoringStrategy';
import { TripApiResponse } from '../dto/TripApiResponse';

const CATEGORIES: BudgetCategory[] = ['FLIGHTS', 'STAYS', 'FOOD', 'TRANSPORT', 'EXPERIENCES'];

const MODE_ICON: Record<TransportMode, string> = {
  FLIGHT: 'plane',
  TRAIN: 'train',
  REGIONAL_BUS: 'bus',
  RURAL_BUS: 'bus',
  SHUTTLE: 'bus',
  SHARED_4X4: 'car',
  FERRY: 'ship',
  WALK: 'walk',
};

const ROUTE_SOURCE_LABEL: Record<RouteSource, string> = {
  OFFICIAL_TRANSIT: 'Official transit',
  REGIONAL_OPERATOR: 'Regional operator',
  LOCAL_KNOWLEDGE: 'Medola pick',
  SPLIT_CHARTER: 'Shared transfer',
};

const SCORE_LABEL_MAP: Record<ScoreLabel, TripApiResponse['flightOptions'][number]['label']> = {
  CHEAPEST: 'Cheapest',
  FASTEST: 'Fastest',
  BEST_VALUE: 'BestValue',
  FLEXIBLE: 'BestValue',
};

const DAY_START_HOUR = 9;
const HOURS_BETWEEN_ITEMS = 3;

function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function timeSlot(index: number): string {
  const totalMinutes = DAY_START_HOUR * 60 + index * HOURS_BETWEEN_ITEMS * 60;
  const hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export interface TripResponseExtras {
  flightOptions?: ScoredOption[];
  stayOptions?: ScoredOption[];
  warnings?: string[];
}

/** Interface-layer translation from the domain Trip aggregate into the flat wire contract. */
export function mapTripToApiResponse(trip: Trip, extras: TripResponseExtras = {}): TripApiResponse {
  return {
    tripId: trip.id,
    origin: trip.origin.label,
    destination: trip.destinations[0]?.label ?? '',
    startDate: isoDate(trip.dateRange.start),
    endDate: isoDate(trip.dateRange.end),
    travelers: trip.travelers,
    pace: trip.preferences.pace,
    interests: trip.preferences.interests,
    budget: {
      total: { amount: trip.budget.total.amount, currency: trip.budget.total.currency },
      lines: CATEGORIES.map((category) => ({
        category,
        allocated: trip.budget.allocationFor(category).amount,
        spent: trip.budget.spentOn(category).amount,
      })),
    },
    itinerary: trip.plan.map((day, dayIndex) => ({
      day: dayIndex + 1,
      date: isoDate(day.date),
      city: day.base.label,
      base: day.base.label,
      items: day.scheduledItems.map((entry, itemIndex) =>
        entry.type === 'EXPERIENCE'
          ? {
              time: timeSlot(itemIndex),
              kind: 'EXPERIENCE' as const,
              title: entry.item.name,
              note: entry.item.tags.join(', '),
              cost: entry.item.cost.amount,
              tag: entry.item.category,
            }
          : {
              time: timeSlot(itemIndex),
              kind: 'TRANSFER' as const,
              title: entry.item.operator,
              note: entry.item.frequency,
              cost: entry.item.price.amount,
              tag: entry.item.mode,
            },
      ),
    })),
    flightOptions: (extras.flightOptions ?? []).map((o) => ({ id: o.optionId, label: SCORE_LABEL_MAP[o.label] })),
    stayOptions: (extras.stayOptions ?? []).map((o) => ({ id: o.optionId, label: SCORE_LABEL_MAP[o.label] })),
    routes: trip.bookedRoutes.map((route, i) => ({
      id: `route-${i}`,
      label: ROUTE_SOURCE_LABEL[route.source],
      totalDurationMinutes: route.totalDurationMinutes,
      price: { amount: route.totalCost.amount, currency: route.totalCost.currency },
      segments: route.legs.map((leg) => ({
        mode: MODE_ICON[leg.mode],
        line: leg.operator,
        from: leg.origin,
        to: leg.destination,
        durationMinutes: leg.durationMinutes,
        detail: leg.frequency,
      })),
    })),
    warnings: extras.warnings ?? [],
  };
}
