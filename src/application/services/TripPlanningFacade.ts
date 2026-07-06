import { randomUUID } from 'crypto';
import { FlightsProvider } from '../../domain/ports/FlightsProvider';
import { StaysProvider } from '../../domain/ports/StaysProvider';
import { OptionScoringStrategy, ScoreLabel } from '../../domain/services/strategies/OptionScoringStrategy';
import { RoutingService } from './RoutingService';
import { BudgetService } from './BudgetService';
import { ItineraryService } from './ItineraryService';
import { TripPlanRequest } from '../dto/TripPlanRequest';
import { TripPlanResponse, ScoredOption } from '../dto/TripPlanResponse';
import { Trip } from '../../domain/entities/Trip';
import { Budget, BudgetCategory } from '../../domain/entities/Budget';
import { UserPreferences } from '../../domain/entities/UserPreferences';
import { DateRange } from '../../domain/value-objects/DateRange';
import { GeoLocation } from '../../domain/value-objects/GeoLocation';
import { Money } from '../../domain/value-objects/Money';
import { TransportOption } from '../../domain/entities/TransportOption';
import { Stay } from '../../domain/entities/Stay';
import { DayPlan } from '../../domain/entities/DayPlan';
import { seededRandom, randomInRange } from '../../domain/services/DeterministicRandom';

/** Coordinates for the handful of places this demo exercises; anything else falls back to a stable fake position. */
const KNOWN_PLACES: Record<string, { lat: number; lng: number; countryCode?: string }> = {
  london: { lat: 51.5072, lng: -0.1276, countryCode: 'GB' },
  'sicily, italy': { lat: 37.5999, lng: 14.0154, countryCode: 'IT' },
  palermo: { lat: 38.1157, lng: 13.3615, countryCode: 'IT' },
  catania: { lat: 37.5079, lng: 15.083, countryCode: 'IT' },
  taormina: { lat: 37.8481, lng: 15.2853, countryCode: 'IT' },
  rome: { lat: 41.9028, lng: 12.4964, countryCode: 'IT' },
  paris: { lat: 48.8566, lng: 2.3522, countryCode: 'FR' },
  'new york': { lat: 40.7128, lng: -74.006, countryCode: 'US' },
  tokyo: { lat: 35.6762, lng: 139.6503, countryCode: 'JP' },
};

const ALLOCATION_RATIOS: Record<BudgetCategory, number> = {
  FLIGHTS: 0.2,
  STAYS: 0.35,
  FOOD: 0.2,
  TRANSPORT: 0.1,
  EXPERIENCES: 0.15,
};

/**
 * Facade pattern: single entry point that hides Flights + Stays + Routing + Budget + Itinerary
 * behind one call — this is what "Tell Medola where you're going and what you can spend" invokes.
 */
export class TripPlanningFacade {
  constructor(
    private readonly flightsProvider: FlightsProvider,
    private readonly staysProvider: StaysProvider,
    private readonly routingService: RoutingService,
    private readonly budgetService: BudgetService,
    private readonly itineraryService: ItineraryService,
    private readonly scoringStrategies: OptionScoringStrategy<unknown>[],
  ) {}

  async planTrip(request: TripPlanRequest): Promise<TripPlanResponse> {
    const origin = this.resolveGeoLocation(request.originLabel);
    const destination = this.resolveGeoLocation(request.destinationLabel);
    const dateRange = new DateRange(new Date(request.startDate), new Date(request.endDate));
    const budgetCeiling = Money.of(request.budgetCeiling, request.currency);

    const preferences = new UserPreferences({
      pace: request.pace,
      interests: request.interests,
      budgetCeiling,
    });

    const tripId = randomUUID();
    const budget = new Budget(tripId, budgetCeiling);
    (Object.keys(ALLOCATION_RATIOS) as BudgetCategory[]).forEach((category) => {
      budget.allocate(category, Money.of(Math.round(budgetCeiling.amount * ALLOCATION_RATIOS[category]), budgetCeiling.currency));
    });

    const trip = new Trip(tripId, origin, [destination], dateRange, request.travelers, preferences, budget);

    const [flightOptions, stayOptions] = await Promise.all([
      this.flightsProvider.search({
        origin,
        destination,
        departureDate: dateRange.start,
        returnDate: dateRange.end,
        travelers: request.travelers,
      }),
      this.staysProvider.search({ location: destination, dateRange, travelers: request.travelers }),
    ]);

    const scoredFlights = this.scoreFlights(flightOptions);
    const scoredStays = this.scoreStays(stayOptions);

    const chosenFlight = scoredFlights.find((s) => s.label === 'BEST_VALUE')?.option ?? flightOptions[0];
    const chosenStay = scoredStays.find((s) => s.label === 'BEST_VALUE')?.option ?? stayOptions[0];
    trip.addStay(chosenStay);

    // The origin->destination hop is already covered by the flight above; the
    // "Routes" story here (and its budget line) is the local last-mile transfer
    // from the arrival hub to where the traveler is actually staying.
    const arrivalHub = this.resolveArrivalHub(destination);
    const route = await this.routingService.planLeg(arrivalHub, destination, dateRange.start);
    trip.addRoute(route);

    const dayPlans = await this.itineraryService.generate(trip, preferences);
    dayPlans.forEach((day) => trip.addDayPlan(day));

    this.recordExpenses(budget, request.travelers, budgetCeiling.currency, chosenFlight, chosenStay, route.totalCost, dayPlans);
    this.budgetService.rebalanceIfNeeded(trip);
    trip.markPlanned();

    const warnings: string[] = [];
    if (trip.budget.isOverBudget()) {
      const overBy = Math.abs(trip.budget.remaining().amount);
      warnings.push(`This plan runs ${overBy} ${budgetCeiling.currency} over your ${budgetCeiling.amount} ${budgetCeiling.currency} budget even after rebalancing.`);
    }

    return {
      trip,
      flightOptions: scoredFlights.map((s): ScoredOption => ({ optionId: s.option.id, label: s.label })),
      stayOptions: scoredStays.map((s): ScoredOption => ({ optionId: s.option.id, label: s.label })),
      warnings,
    };
  }

  private recordExpenses(
    budget: Budget,
    travelers: number,
    currency: string,
    flight: TransportOption,
    stay: Stay,
    transportCost: Money,
    dayPlans: DayPlan[],
  ): void {
    this.budgetService.recordExpense(budget, 'FLIGHTS', Money.of(flight.price.amount * travelers, flight.price.currency));
    this.budgetService.recordExpense(budget, 'STAYS', stay.totalCost);
    this.budgetService.recordExpense(budget, 'TRANSPORT', Money.of(transportCost.amount * travelers, transportCost.currency));

    let foodTotal = 0;
    let experiencesTotal = 0;
    for (const day of dayPlans) {
      for (const entry of day.scheduledItems) {
        if (entry.type !== 'EXPERIENCE') continue;
        if (entry.item.category === 'FOOD') foodTotal += entry.item.cost.amount;
        else experiencesTotal += entry.item.cost.amount;
      }
    }
    if (foodTotal > 0) this.budgetService.recordExpense(budget, 'FOOD', Money.of(foodTotal, currency));
    if (experiencesTotal > 0) this.budgetService.recordExpense(budget, 'EXPERIENCES', Money.of(experiencesTotal, currency));
  }

  private scoreFlights(options: TransportOption[]): Array<{ option: TransportOption; label: ScoreLabel }> {
    if (options.length === 0) return [];
    return this.scoringStrategies.map((strategy) => {
      let best = options[0];
      let bestScore = -Infinity;
      for (const option of options) {
        const score = strategy.score(option, options);
        if (score > bestScore) {
          bestScore = score;
          best = option;
        }
      }
      return { option: best, label: strategy.label };
    });
  }

  /** Stay lacks durationMinutes, so it can't satisfy the generic Priceable&Timed strategies — scored directly instead. */
  private scoreStays(options: Stay[]): Array<{ option: Stay; label: ScoreLabel }> {
    if (options.length === 0) return [];
    const cheapest = options.reduce((best, s) => (s.totalCost.amount < best.totalCost.amount ? s : best));
    const bestValue = options.reduce((best, s) => {
      const valueOf = (o: Stay) => (o.rating ?? 5) / o.totalCost.amount;
      return valueOf(s) > valueOf(best) ? s : best;
    });
    return [
      { option: cheapest, label: 'CHEAPEST' },
      { option: bestValue, label: 'BEST_VALUE' },
    ];
  }

  /** A fake "airport/station" a modest distance from the destination, for the local arrival transfer. */
  private resolveArrivalHub(destination: GeoLocation): GeoLocation {
    const rand = seededRandom(`hub:${destination.label}`);
    const distanceKm = randomInRange(rand, 10, 180);
    const bearingRad = randomInRange(rand, 0, Math.PI * 2);
    const latOffset = (distanceKm / 111) * Math.cos(bearingRad);
    const lngOffset = (distanceKm / (111 * Math.cos((destination.lat * Math.PI) / 180))) * Math.sin(bearingRad);
    return new GeoLocation(`${destination.label} arrival hub`, destination.lat + latOffset, destination.lng + lngOffset, destination.countryCode);
  }

  private resolveGeoLocation(label: string): GeoLocation {
    const key = label.trim().toLowerCase();
    const known = KNOWN_PLACES[key];
    if (known) return new GeoLocation(label, known.lat, known.lng, known.countryCode);

    const rand = seededRandom(`geo:${key}`);
    return new GeoLocation(label, randomInRange(rand, -55, 65), randomInRange(rand, -170, 170));
  }
}
