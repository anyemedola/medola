import { Money } from '../value-objects/Money';
import { GeoLocation } from '../value-objects/GeoLocation';

export type ExperienceCategory = 'FOOD' | 'CULTURE' | 'NATURE' | 'ADVENTURE';

export class Experience {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly category: ExperienceCategory,
    public readonly location: GeoLocation,
    public readonly cost: Money,
    public readonly durationMinutes: number,
    public readonly tags: string[] = [],
  ) {}
}
