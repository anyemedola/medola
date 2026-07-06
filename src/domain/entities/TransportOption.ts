import { Money } from '../value-objects/Money';

export type TransportMode =
  | 'FLIGHT'
  | 'TRAIN'
  | 'REGIONAL_BUS'
  | 'RURAL_BUS'
  | 'SHUTTLE'
  | 'SHARED_4X4'
  | 'FERRY'
  | 'WALK';

export interface TransportOptionProps {
  id: string;
  mode: TransportMode;
  operator: string;
  origin: string;
  destination: string;
  departure: Date;
  arrival: Date;
  price: Money;
  /** e.g. "hourly", "once daily" — surfaces the "no routes found" edge cases the deck calls out. */
  frequency?: string;
  bookingUrl?: string;
}

export class TransportOption {
  constructor(private readonly props: TransportOptionProps) {}

  get id(): string {
    return this.props.id;
  }

  get mode(): TransportMode {
    return this.props.mode;
  }

  get operator(): string {
    return this.props.operator;
  }

  get origin(): string {
    return this.props.origin;
  }

  get destination(): string {
    return this.props.destination;
  }

  get departure(): Date {
    return this.props.departure;
  }

  get arrival(): Date {
    return this.props.arrival;
  }

  get price(): Money {
    return this.props.price;
  }

  get frequency(): string | undefined {
    return this.props.frequency;
  }

  get bookingUrl(): string | undefined {
    return this.props.bookingUrl;
  }

  get durationMinutes(): number {
    return Math.round((this.props.arrival.getTime() - this.props.departure.getTime()) / 60_000);
  }
}
