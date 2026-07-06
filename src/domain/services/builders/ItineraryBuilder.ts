import { DayPlan } from '../../entities/DayPlan';
import { Experience } from '../../entities/Experience';
import { TransportOption } from '../../entities/TransportOption';
import { GeoLocation } from '../../value-objects/GeoLocation';
import { Pace } from '../../entities/UserPreferences';

/** Builder pattern: assembles a Trip's day-by-day plan step by step, one day at a time. */
export class ItineraryBuilder {
  private readonly dayPlans: DayPlan[] = [];
  private currentDay?: DayPlan;

  startDay(date: Date, base: GeoLocation, pace: Pace): this {
    this.currentDay = new DayPlan(date, base, pace);
    this.dayPlans.push(this.currentDay);
    return this;
  }

  addExperience(experience: Experience): this {
    this.assertDayStarted().addExperience(experience);
    return this;
  }

  addTransfer(option: TransportOption): this {
    this.assertDayStarted().addTransfer(option);
    return this;
  }

  build(): DayPlan[] {
    return this.dayPlans;
  }

  private assertDayStarted(): DayPlan {
    if (!this.currentDay) {
      throw new Error('Call startDay() before adding items to the itinerary.');
    }
    return this.currentDay;
  }
}
