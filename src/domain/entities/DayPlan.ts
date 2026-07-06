import { Money } from '../value-objects/Money';
import { GeoLocation } from '../value-objects/GeoLocation';
import { Experience } from './Experience';
import { TransportOption } from './TransportOption';
import { Pace } from './UserPreferences';

export type DayPlanItem =
  | { type: 'EXPERIENCE'; item: Experience }
  | { type: 'TRANSFER'; item: TransportOption };

/** One day of a Trip: a base city/town, its pace, and the ordered experiences/transfers in it. */
export class DayPlan {
  private readonly items: DayPlanItem[] = [];

  constructor(
    public readonly date: Date,
    public readonly base: GeoLocation,
    public readonly pace: Pace,
  ) {}

  addExperience(experience: Experience): void {
    this.items.push({ type: 'EXPERIENCE', item: experience });
  }

  addTransfer(option: TransportOption): void {
    this.items.push({ type: 'TRANSFER', item: option });
  }

  get scheduledItems(): readonly DayPlanItem[] {
    return this.items;
  }

  get dailyCost(): Money {
    return this.items.reduce((total, entry) => {
      const cost = entry.type === 'EXPERIENCE' ? entry.item.cost : entry.item.price;
      return total.add(cost);
    }, Money.zero('EUR'));
  }
}
