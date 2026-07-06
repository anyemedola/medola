import { Trip } from '../../domain/entities/Trip';
import { DayPlan } from '../../domain/entities/DayPlan';
import { UserPreferences, Pace } from '../../domain/entities/UserPreferences';
import { ItineraryBuilder } from '../../domain/services/builders/ItineraryBuilder';
import { ExperiencesProvider } from '../../domain/ports/ExperiencesProvider';

const ITEMS_PER_DAY: Record<Pace, number> = { RELAXED: 2, MODERATE: 3, PACKED: 4 };

export class ItineraryService {
  constructor(private readonly experiencesProvider: ExperiencesProvider) {}

  async generate(trip: Trip, preferences: UserPreferences): Promise<DayPlan[]> {
    const builder = new ItineraryBuilder();
    const base = trip.destinations[0];
    const experiences = await this.experiencesProvider.findExperiences({
      location: base,
      interests: preferences.interests,
    });
    const itemsPerDay = ITEMS_PER_DAY[preferences.pace];

    for (let day = 0; day < trip.dateRange.days; day++) {
      const date = new Date(trip.dateRange.start);
      date.setDate(date.getDate() + day);
      builder.startDay(date, base, preferences.pace);

      for (let slot = 0; slot < itemsPerDay && experiences.length > 0; slot++) {
        builder.addExperience(experiences[(day * itemsPerDay + slot) % experiences.length]);
      }
    }
    return builder.build();
  }
}
