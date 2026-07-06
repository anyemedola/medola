import { BaseRouteResolver } from './BaseRouteResolver';
import { RouteRequest } from '../../../../domain/ports/RoutesProvider';
import { Route } from '../../../../domain/entities/Route';
import { haversineKm } from '../../../../domain/services/Geo';
import { seededRandom, randomInRange } from '../../../../domain/services/DeterministicRandom';
import { TransportOptionFactory } from '../../shared/TransportOptionFactory';

/** Last-resort link: "when to just split a 4x4" — always produces a door-to-door answer, so the chain never truly fails. */
export class SplitCharterResolver extends BaseRouteResolver {
  protected async tryResolve(request: RouteRequest): Promise<Route | null> {
    const distanceKm = haversineKm(request.origin, request.destination);
    const rand = seededRandom(`charter:${request.origin.label}->${request.destination.label}`);
    const departure = new Date(request.date);
    const durationMinutes = Math.round((distanceKm / 60) * 60 + randomInRange(rand, 5, 20));
    const arrival = new Date(departure.getTime() + durationMinutes * 60_000);

    const leg = TransportOptionFactory.fromTransitApi(
      {
        id: 'charter-1',
        operator: 'Shared 4x4 transfer',
        origin: request.origin.label,
        destination: request.destination.label,
        departure,
        arrival,
        priceAmount: Math.round(20 + distanceKm * 0.5),
        priceCurrency: 'USD',
        frequency: 'door pickup, book in-app the night before',
      },
      'SHARED_4X4',
    );

    return new Route(request.origin, request.destination, [leg], 'SPLIT_CHARTER');
  }
}
