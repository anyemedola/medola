import { ExperiencesProvider, ExperienceSearchCriteria } from '../../../domain/ports/ExperiencesProvider';
import { Experience, ExperienceCategory } from '../../../domain/entities/Experience';
import { Money } from '../../../domain/value-objects/Money';
import { seededRandom, randomInRange } from '../../../domain/services/DeterministicRandom';

const TEMPLATES: Record<ExperienceCategory, Array<{ name: string; tags: string[]; minCost: number; maxCost: number; durationMinutes: number }>> = {
  FOOD: [
    { name: 'Street food market crawl', tags: ['food', 'local'], minCost: 15, maxCost: 30, durationMinutes: 120 },
    { name: 'Family-run trattoria dinner', tags: ['food', 'dinner'], minCost: 20, maxCost: 45, durationMinutes: 90 },
    { name: 'Wine & tasting menu', tags: ['food', 'wine'], minCost: 25, maxCost: 55, durationMinutes: 100 },
  ],
  CULTURE: [
    { name: 'Old town cathedral + viewpoint', tags: ['history', 'landmark'], minCost: 0, maxCost: 12, durationMinutes: 90 },
    { name: 'Guided historic centre walk', tags: ['history', 'walking'], minCost: 10, maxCost: 20, durationMinutes: 120 },
    { name: 'Local museum visit', tags: ['history', 'culture'], minCost: 6, maxCost: 15, durationMinutes: 75 },
  ],
  NATURE: [
    { name: 'Public beach swim', tags: ['coast', 'free'], minCost: 0, maxCost: 0, durationMinutes: 150 },
    { name: 'Coastal boat tour', tags: ['coast', 'boat'], minCost: 20, maxCost: 40, durationMinutes: 180 },
    { name: 'Sunset viewpoint walk', tags: ['nature', 'free'], minCost: 0, maxCost: 5, durationMinutes: 60 },
  ],
  ADVENTURE: [
    { name: 'Guided hiking trail', tags: ['hiking', 'outdoors'], minCost: 15, maxCost: 35, durationMinutes: 210 },
    { name: '4x4 backcountry excursion', tags: ['adventure', 'guide'], minCost: 50, maxCost: 90, durationMinutes: 240 },
    { name: 'Bike the old railway path', tags: ['hiking', 'bike'], minCost: 10, maxCost: 25, durationMinutes: 150 },
  ],
};

const INTEREST_CATEGORY_MAP: Array<{ match: RegExp; category: ExperienceCategory }> = [
  { match: /food|wine|dining|market/i, category: 'FOOD' },
  { match: /history|culture|baroque|museum/i, category: 'CULTURE' },
  { match: /coast|swim|beach|nature|slow/i, category: 'NATURE' },
  { match: /hik|trail|adventure|active/i, category: 'ADVENTURE' },
];

function categoriesForInterests(interests: string[]): ExperienceCategory[] {
  const matched = new Set<ExperienceCategory>();
  for (const interest of interests) {
    for (const rule of INTEREST_CATEGORY_MAP) {
      if (rule.match.test(interest)) matched.add(rule.category);
    }
  }
  return matched.size ? [...matched] : (['FOOD', 'CULTURE', 'NATURE', 'ADVENTURE'] as ExperienceCategory[]);
}

/**
 * No GOOGLE_PLACES_API_KEY is wired yet, so this returns a deterministic fake pool of
 * experiences (seeded by location+interests) matched against the traveler's stated
 * interests instead of querying the real Places API — swap the body once a key exists.
 */
export class GooglePlacesExperiencesAdapter implements ExperiencesProvider {
  constructor(private readonly apiKey: string) {}

  async findExperiences(criteria: ExperienceSearchCriteria): Promise<Experience[]> {
    const categories = criteria.categories?.length ? criteria.categories : categoriesForInterests(criteria.interests);
    const seed = `experiences:${criteria.location.label}:${criteria.interests.join(',')}`;
    const rand = seededRandom(seed);
    const currency = 'USD';

    const experiences: Experience[] = [];
    categories.forEach((category) => {
      TEMPLATES[category].forEach((template, i) => {
        const cost = Money.of(Math.round(randomInRange(rand, template.minCost, template.maxCost)), currency);
        experiences.push(
          new Experience(
            `exp-${category.toLowerCase()}-${i}`,
            `${template.name} · ${criteria.location.label}`,
            category,
            criteria.location,
            cost,
            template.durationMinutes,
            template.tags,
          ),
        );
      });
    });
    return experiences;
  }
}
