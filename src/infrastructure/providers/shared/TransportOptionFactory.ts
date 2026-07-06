import { TransportOption, TransportMode } from '../../../domain/entities/TransportOption';
import { Money } from '../../../domain/value-objects/Money';

/** Common shape every fake/real provider in this codebase normalizes its raw payload into. */
export interface RawTransportLeg {
  id: string;
  mode?: TransportMode;
  operator: string;
  origin: string;
  destination: string;
  departure: Date;
  arrival: Date;
  priceAmount: number;
  priceCurrency: string;
  frequency?: string;
  bookingUrl?: string;
}

/** Factory pattern: normalizes each provider's raw payload shape into one consistent TransportOption. */
export class TransportOptionFactory {
  static fromFlightApi(raw: RawTransportLeg): TransportOption {
    return this.build(raw, 'FLIGHT');
  }

  static fromTransitApi(raw: RawTransportLeg, mode: TransportMode): TransportOption {
    return this.build(raw, mode);
  }

  static fromLocalKnowledge(raw: RawTransportLeg): TransportOption {
    return this.build(raw, raw.mode ?? 'RURAL_BUS');
  }

  private static build(raw: RawTransportLeg, mode: TransportMode): TransportOption {
    return new TransportOption({
      id: raw.id,
      mode,
      operator: raw.operator,
      origin: raw.origin,
      destination: raw.destination,
      departure: raw.departure,
      arrival: raw.arrival,
      price: Money.of(raw.priceAmount, raw.priceCurrency),
      frequency: raw.frequency,
      bookingUrl: raw.bookingUrl,
    });
  }
}
