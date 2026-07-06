import { StaysProvider, StaySearchCriteria } from '../../../domain/ports/StaysProvider';
import { Stay, StayType } from '../../../domain/entities/Stay';
import { Money } from '../../../domain/value-objects/Money';
import { seededRandom, randomInRange, pick } from '../../../domain/services/DeterministicRandom';

const STAY_TYPES: Array<{ type: StayType; label: string; priceMultiplier: number }> = [
  { type: 'BED_AND_BREAKFAST', label: 'Boutique B&B', priceMultiplier: 0.8 },
  { type: 'APARTMENT', label: 'Sea-view apartment', priceMultiplier: 1.1 },
  { type: 'GUESTHOUSE', label: 'Design guesthouse', priceMultiplier: 1.0 },
];

/**
 * Adapter pattern: wraps the Booking.com partner API behind the domain's StaysProvider port.
 * No BOOKING_API_KEY is wired yet, so this returns deterministic fake listings seeded by
 * location+dates instead of a real partner-API call — swap the body once a key exists.
 */
export class BookingStaysAdapter implements StaysProvider {
  constructor(private readonly apiKey: string) {}

  async search(criteria: StaySearchCriteria): Promise<Stay[]> {
    const seed = `stays:${criteria.location.label}:${criteria.dateRange.start.toISOString().slice(0, 10)}`;
    const rand = seededRandom(seed);
    const currency = criteria.maxPricePerNight?.currency ?? 'USD';
    const basePricePerNight = randomInRange(rand, 80, 160);

    return STAY_TYPES.map((option, i) => {
      const pricePerNight = Money.of(Math.round(basePricePerNight * option.priceMultiplier), currency);
      const rating = Math.round(randomInRange(rand, 82, 96)) / 10;
      return new Stay(
        `stay-${i}-${option.type.toLowerCase()}`,
        `${pick(rand, ['Palazzo', 'Casa', 'Villa'])} ${criteria.location.label.split(',')[0]}`,
        criteria.location,
        criteria.dateRange,
        pricePerNight,
        option.type,
        rating,
      );
    });
  }
}
