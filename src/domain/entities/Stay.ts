import { Money } from '../value-objects/Money';
import { GeoLocation } from '../value-objects/GeoLocation';
import { DateRange } from '../value-objects/DateRange';

export type StayType = 'HOTEL' | 'GUESTHOUSE' | 'BED_AND_BREAKFAST' | 'HOSTEL' | 'APARTMENT';

export class Stay {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly location: GeoLocation,
    public readonly dateRange: DateRange,
    public readonly pricePerNight: Money,
    public readonly type: StayType,
    public readonly rating?: number,
  ) {}

  get totalCost(): Money {
    return Money.of(this.pricePerNight.amount * this.dateRange.nights, this.pricePerNight.currency);
  }
}
