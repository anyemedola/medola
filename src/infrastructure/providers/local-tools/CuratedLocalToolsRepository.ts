import { LocalToolsProvider, LocalApp } from '../../../domain/ports/LocalToolsProvider';
import { GeoLocation } from '../../../domain/value-objects/GeoLocation';

/**
 * Backs slide 8: "Curated for Sicily, not a generic list" — Moovit + AST/Interbus, Glovo + TheFork,
 * Komoot + Windy, Revolut + WhatsApp. This is a small generic starter list (not yet keyed by
 * destination.countryCode) since no per-region curation database exists yet — good enough to
 * exercise the port end-to-end; extend with real per-region entries as destinations are added.
 */
export class CuratedLocalToolsRepository implements LocalToolsProvider {
  private readonly defaults: LocalApp[] = [
    { name: 'Moovit', category: 'MOBILITY', reason: 'Most reliable live city-transit times — better than generic maps in most towns.' },
    { name: 'FREE NOW', category: 'MOBILITY', reason: 'Licensed local taxis where ride-hail apps have no coverage.' },
    { name: 'Glovo', category: 'FOOD', reason: 'Delivery coverage in smaller towns that bigger apps skip.' },
    { name: 'TheFork', category: 'FOOD', reason: 'Book tables that fill up, often with early-sitting discounts.' },
    { name: 'Komoot', category: 'TRAILS', reason: 'Best offline trail maps for hikes outside city center.' },
    { name: 'Windy', category: 'TRAILS', reason: 'Check wind/weather before any summit or coastal trail.' },
    { name: 'Revolut', category: 'ESSENTIALS', reason: 'Skip dynamic-currency conversion fees on card payments.' },
    { name: 'WhatsApp', category: 'ESSENTIALS', reason: 'How local hosts, drivers and guides actually reach you.' },
  ];

  async recommend(_destination: GeoLocation): Promise<LocalApp[]> {
    return this.defaults;
  }
}
