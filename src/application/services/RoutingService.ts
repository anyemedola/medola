import { RoutesProvider } from '../../domain/ports/RoutesProvider';
import { GeoLocation } from '../../domain/value-objects/GeoLocation';
import { Route } from '../../domain/entities/Route';

/** Application face of routing — has no idea a resolver chain lives behind RoutesProvider. */
export class RoutingService {
  constructor(private readonly routesProvider: RoutesProvider) {}

  async planLeg(origin: GeoLocation, destination: GeoLocation, date: Date): Promise<Route> {
    return this.routesProvider.findRoute({ origin, destination, date });
  }

  async planAllTransfers(stops: { location: GeoLocation; date: Date }[]): Promise<Route[]> {
    const routes: Route[] = [];
    for (let i = 0; i < stops.length - 1; i++) {
      routes.push(await this.planLeg(stops[i].location, stops[i + 1].location, stops[i + 1].date));
    }
    return routes;
  }
}
