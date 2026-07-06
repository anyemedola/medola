import { GeoLocation } from '../value-objects/GeoLocation';

export interface LocalApp {
  name: string;
  category: 'MOBILITY' | 'FOOD' | 'TRAILS' | 'ESSENTIALS';
  reason: string;
}

/** "The apps locals actually open" — curated per destination, not a generic app-store list. */
export interface LocalToolsProvider {
  recommend(destination: GeoLocation): Promise<LocalApp[]>;
}
