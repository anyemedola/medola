import { GeoLocation } from '../value-objects/GeoLocation';
import { DateRange } from '../value-objects/DateRange';
import { Money } from '../value-objects/Money';
import { Stay } from '../entities/Stay';

export interface StaySearchCriteria {
  location: GeoLocation;
  dateRange: DateRange;
  travelers: number;
  maxPricePerNight?: Money;
}

/** Port implemented by adapters such as Booking.com/Airbnb — see infrastructure/providers/stays. */
export interface StaysProvider {
  search(criteria: StaySearchCriteria): Promise<Stay[]>;
}
