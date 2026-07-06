import { TripRepository } from '../../domain/ports/TripRepository';
import { Trip } from '../../domain/entities/Trip';

/** Reference adapter — swap for a PostgresTripRepository/etc. without touching application code. */
export class InMemoryTripRepository implements TripRepository {
  private readonly trips = new Map<string, Trip>();

  async save(trip: Trip): Promise<void> {
    this.trips.set(trip.id, trip);
  }

  async findById(id: string): Promise<Trip | null> {
    return this.trips.get(id) ?? null;
  }
}
