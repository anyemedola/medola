import { Money } from '../value-objects/Money';
import { GeoLocation } from '../value-objects/GeoLocation';
import { TransportOption } from './TransportOption';

/** Where the leg data came from — lets the UI say "Medola pick" vs. "official". */
export type RouteSource = 'OFFICIAL_TRANSIT' | 'REGIONAL_OPERATOR' | 'LOCAL_KNOWLEDGE' | 'SPLIT_CHARTER';

export class Route {
  constructor(
    public readonly origin: GeoLocation,
    public readonly destination: GeoLocation,
    public readonly legs: TransportOption[],
    public readonly source: RouteSource,
  ) {}

  get totalDurationMinutes(): number {
    return this.legs.reduce((sum, leg) => sum + leg.durationMinutes, 0);
  }

  get totalCost(): Money {
    const currency = this.legs[0]?.price.currency ?? 'EUR';
    return this.legs.reduce((sum, leg) => sum.add(leg.price), Money.zero(currency));
  }
}
