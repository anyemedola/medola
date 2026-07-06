import { ExperiencesProvider, ExperienceSearchCriteria } from '../../domain/ports/ExperiencesProvider';
import { Experience } from '../../domain/entities/Experience';

export class RecommendExperiencesUseCase {
  constructor(private readonly experiencesProvider: ExperiencesProvider) {}

  async execute(criteria: ExperienceSearchCriteria): Promise<Experience[]> {
    return this.experiencesProvider.findExperiences(criteria);
  }
}
