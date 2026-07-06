import { BaseRouteResolver } from './BaseRouteResolver';
import { RouteRequest } from '../../../../domain/ports/RoutesProvider';
import { Route } from '../../../../domain/entities/Route';
import { haversineKm } from '../../../../domain/services/Geo';
import { seededRandom, randomInRange } from '../../../../domain/services/DeterministicRandom';
import { TransportOptionFactory } from '../../shared/TransportOptionFactory';

const MIN_DISTANCE_KM = 150;
const MAX_DISTANCE_KM = 400;

/** Second link: regional coach/train operators (e.g. AST/Interbus) covering mid-range hops the big feeds miss. */
export class RegionalOperatorResolver extends BaseRouteResolver {
  protected async tryResolve(request: RouteRequest): Promise<Route | null> {
    const distanceKm = haversineKm(request.origin, request.destination);
    if (distanceKm <= MIN_DISTANCE_KM || distanceKm > MAX_DISTANCE_KM) return null;

    const rand = seededRandom(`regional:${request.origin.label}->${request.destination.label}`);
    const trainDeparture = new Date(request.date);
    const trainDuration = Math.round((distanceKm * 0.6 / 80) * 60 + randomInRange(rand, 5, 15));
    const trainArrival = new Date(trainDeparture.getTime() + trainDuration * 60_000);

    const trainLeg = TransportOptionFactory.fromTransitApi(
      {
        id: 'regional-1',
        operator: 'Trenitalia regionale',
        origin: request.origin.label,
        destination: `${request.destination.label} (hub)`,
        departure: trainDeparture,
        arrival: trainArrival,
        priceAmount: Math.round(3 + distanceKm * 0.6 * 0.07),
        priceCurrency: 'USD',
      },
      'TRAIN',
    );

    const busDeparture = new Date(trainArrival.getTime() + 10 * 60_000);
    const busDuration = Math.round((distanceKm * 0.4 / 45) * 60 + randomInRange(rand, 10, 25));
    const busArrival = new Date(busDeparture.getTime() + busDuration * 60_000);

    const busLeg = TransportOptionFactory.fromTransitApi(
      {
        id: 'regional-2',
        operator: 'Regional coach',
        origin: `${request.destination.label} (hub)`,
        destination: request.destination.label,
        departure: busDeparture,
        arrival: busArrival,
        priceAmount: Math.round(2 + distanceKm * 0.4 * 0.05),
        priceCurrency: 'USD',
        frequency: 'every 1-2 hours',
      },
      'REGIONAL_BUS',
    );

    return new Route(request.origin, request.destination, [trainLeg, busLeg], 'REGIONAL_OPERATOR');
  }
}
