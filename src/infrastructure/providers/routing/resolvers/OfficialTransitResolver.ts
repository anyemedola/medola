import { BaseRouteResolver } from './BaseRouteResolver';
import { RouteRequest } from '../../../../domain/ports/RoutesProvider';
import { Route } from '../../../../domain/entities/Route';
import { haversineKm } from '../../../../domain/services/Geo';
import { seededRandom, randomInRange } from '../../../../domain/services/DeterministicRandom';
import { TransportOptionFactory } from '../../shared/TransportOptionFactory';

const MAX_DISTANCE_KM = 150;

/** First link: the big, well-mapped routes — regional trains that official transit APIs know about. */
export class OfficialTransitResolver extends BaseRouteResolver {
  protected async tryResolve(request: RouteRequest): Promise<Route | null> {
    const distanceKm = haversineKm(request.origin, request.destination);
    if (distanceKm > MAX_DISTANCE_KM) return null;

    const rand = seededRandom(`official:${request.origin.label}->${request.destination.label}`);
    const departure = new Date(request.date);
    const durationMinutes = Math.round((distanceKm / 70) * 60 + randomInRange(rand, 5, 20));
    const arrival = new Date(departure.getTime() + durationMinutes * 60_000);

    const leg = TransportOptionFactory.fromTransitApi(
      {
        id: 'official-1',
        operator: 'Trenitalia regionale',
        origin: request.origin.label,
        destination: request.destination.label,
        departure,
        arrival,
        priceAmount: Math.round(2 + distanceKm * 0.08),
        priceCurrency: 'USD',
        frequency: 'hourly',
      },
      'TRAIN',
    );

    return new Route(request.origin, request.destination, [leg], 'OFFICIAL_TRANSIT');
  }
}
