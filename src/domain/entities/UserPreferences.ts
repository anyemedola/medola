import { Money } from '../value-objects/Money';

export type Pace = 'RELAXED' | 'MODERATE' | 'PACKED';

export interface UserPreferencesProps {
  pace: Pace;
  interests: string[];
  dietary?: string[];
  mobilityConstraints?: string[];
  budgetCeiling: Money;
}

export class UserPreferences {
  constructor(private readonly props: UserPreferencesProps) {}

  get pace(): Pace {
    return this.props.pace;
  }

  get interests(): string[] {
    return this.props.interests;
  }

  get dietary(): string[] {
    return this.props.dietary ?? [];
  }

  get mobilityConstraints(): string[] {
    return this.props.mobilityConstraints ?? [];
  }

  get budgetCeiling(): Money {
    return this.props.budgetCeiling;
  }
}
