import { GeoLocation } from '../value-objects/GeoLocation';
import { Money } from '../value-objects/Money';
import { TransportOption } from '../entities/TransportOption';

export interface FlightSearchCriteria {
  origin: GeoLocation;
  destination: GeoLocation;
  departureDate: Date;
  returnDate?: Date;
  travelers: number;
  maxPrice?: Money;
}

/** Port implemented by adapters such as Amadeus/Skyscanner — see infrastructure/providers/flights. */
export interface FlightsProvider {
  search(criteria: FlightSearchCriteria): Promise<TransportOption[]>;
}
