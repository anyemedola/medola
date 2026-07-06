import { FlightsProvider, FlightSearchCriteria } from '../../../domain/ports/FlightsProvider';
import { TransportOption } from '../../../domain/entities/TransportOption';
import { seededRandom, randomInRange, pick } from '../../../domain/services/DeterministicRandom';
import { haversineKm } from '../../../domain/services/Geo';
import { TransportOptionFactory } from '../shared/TransportOptionFactory';

const AIRLINES: Array<{ name: string; code: string }> = [
  { name: 'Ryanair', code: 'FR' },
  { name: 'easyJet', code: 'U2' },
  { name: 'ITA Airways', code: 'AZ' },
  { name: 'Vueling', code: 'VY' },
];

/**
 * Adapter pattern: wraps the Amadeus SDK's shape behind the domain's FlightsProvider port.
 * No AMADEUS_API_KEY is wired yet (see infrastructure/config/env.ts), so this generates
 * deterministic fake offers seeded by route+date instead of calling the real Flight Offers API —
 * swap the body for a real HTTP call once a key is available; the port/signature won't change.
 */
export class AmadeusFlightsAdapter implements FlightsProvider {
  constructor(private readonly apiKey: string) {}

  async search(criteria: FlightSearchCriteria): Promise<TransportOption[]> {
    const seed = `flights:${criteria.origin.label}->${criteria.destination.label}:${criteria.departureDate.toISOString().slice(0, 10)}`;
    const rand = seededRandom(seed);
    const distanceKm = haversineKm(criteria.origin, criteria.destination);
    const basePrice = Math.max(45, distanceKm * 0.055);

    return [0, 1, 2].map((i) => {
      const airline = pick(rand, AIRLINES);
      const stops = i === 2 ? 1 : 0;
      const priceAmount = Math.round(basePrice * (0.75 + i * 0.25 + randomInRange(rand, -0.05, 0.08)));
      const durationMinutes = Math.round((distanceKm / 780) * 60 + 45 + stops * 90 + randomInRange(rand, -10, 15));
      const departure = new Date(criteria.departureDate);
      departure.setHours(6 + Math.floor(randomInRange(rand, 0, 10)), Math.floor(randomInRange(rand, 0, 59)));
      const arrival = new Date(departure.getTime() + durationMinutes * 60_000);

      return TransportOptionFactory.fromFlightApi({
        id: `flight-${i}-${airline.code}`,
        operator: airline.name,
        origin: criteria.origin.label,
        destination: criteria.destination.label,
        departure,
        arrival,
        priceAmount,
        priceCurrency: criteria.maxPrice?.currency ?? 'USD',
      });
    });
  }
}
