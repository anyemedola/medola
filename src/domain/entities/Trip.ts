import { DateRange } from '../value-objects/DateRange';
import { GeoLocation } from '../value-objects/GeoLocation';
import { Budget } from './Budget';
import { DayPlan } from './DayPlan';
import { Stay } from './Stay';
import { Route } from './Route';
import { UserPreferences } from './UserPreferences';

export type TripStatus = 'DRAFT' | 'PLANNED' | 'BOOKED' | 'ARCHIVED';

/** Aggregate root: the only entry point through which day plans, stays, routes and budget are mutated together. */
export class Trip {
  private dayPlans: DayPlan[] = [];
  private stays: Stay[] = [];
  private routes: Route[] = [];
  private status: TripStatus = 'DRAFT';

  constructor(
    public readonly id: string,
    public readonly origin: GeoLocation,
    public readonly destinations: GeoLocation[],
    public readonly dateRange: DateRange,
    public readonly travelers: number,
    public readonly preferences: UserPreferences,
    public readonly budget: Budget,
  ) {}

  addDayPlan(dayPlan: DayPlan): void {
    this.dayPlans.push(dayPlan);
  }

  addStay(stay: Stay): void {
    this.stays.push(stay);
  }

  addRoute(route: Route): void {
    this.routes.push(route);
  }

  markPlanned(): void {
    this.status = 'PLANNED';
  }

  get plan(): readonly DayPlan[] {
    return this.dayPlans;
  }

  get bookedStays(): readonly Stay[] {
    return this.stays;
  }

  get bookedRoutes(): readonly Route[] {
    return this.routes;
  }

  get currentStatus(): TripStatus {
    return this.status;
  }
}
