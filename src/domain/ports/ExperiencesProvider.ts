import { GeoLocation } from '../value-objects/GeoLocation';
import { Experience, ExperienceCategory } from '../entities/Experience';

export interface ExperienceSearchCriteria {
  location: GeoLocation;
  interests: string[];
  categories?: ExperienceCategory[];
}

export interface ExperiencesProvider {
  findExperiences(criteria: ExperienceSearchCriteria): Promise<Experience[]>;
}
