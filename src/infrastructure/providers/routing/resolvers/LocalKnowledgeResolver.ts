import { BaseRouteResolver } from './BaseRouteResolver';
import { RouteRequest } from '../../../../domain/ports/RoutesProvider';
import { Route } from '../../../../domain/entities/Route';
import { haversineKm } from '../../../../domain/services/Geo';
import { seededRandom, randomInRange } from '../../../../domain/services/DeterministicRandom';
import { TransportOptionFactory } from '../../shared/TransportOptionFactory';

const MIN_DISTANCE_KM = 400;
const MAX_DISTANCE_KM = 800;

/**
 * Third link: "the once-a-day Etna bus, which station the shuttle really leaves from" —
 * a hand-curated knowledge base for the routes official feeds don't cover well.
 */
export class LocalKnowledgeResolver extends BaseRouteResolver {
  protected async tryResolve(request: RouteRequest): Promise<Route | null> {
    const distanceKm = haversineKm(request.origin, request.destination);
    if (distanceKm <= MIN_DISTANCE_KM || distanceKm > MAX_DISTANCE_KM) return null;

    const rand = seededRandom(`local:${request.origin.label}->${request.destination.label}`);
    const departure = new Date(request.date);
    departure.setHours(8, 15, 0, 0);
    const durationMinutes = Math.round((distanceKm / 40) * 60 + randomInRange(rand, 10, 30));
    const arrival = new Date(departure.getTime() + durationMinutes * 60_000);

    const leg = TransportOptionFactory.fromLocalKnowledge({
      id: 'local-1',
      mode: 'RURAL_BUS',
      operator: 'Local rural operator',
      origin: request.origin.label,
      destination: request.destination.label,
      departure,
      arrival,
      priceAmount: Math.round(4 + distanceKm * 0.04),
      priceCurrency: 'USD',
      frequency: 'ONE departure daily — miss it and you are stuck, book a shared 4x4 instead',
    });

    return new Route(request.origin, request.destination, [leg], 'LOCAL_KNOWLEDGE');
  }
}
