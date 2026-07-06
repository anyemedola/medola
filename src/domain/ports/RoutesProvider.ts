import { GeoLocation } from '../value-objects/GeoLocation';
import { Route } from '../entities/Route';

export interface RouteRequest {
  origin: GeoLocation;
  destination: GeoLocation;
  date: Date;
}

/**
 * The "Rome2Rio that doesn't quit" port. RoutingService only knows this contract;
 * infrastructure/providers/routing/RoutesProviderAdapter is the one that knows a
 * Chain of Responsibility of resolvers hides behind it.
 */
export interface RoutesProvider {
  findRoute(request: RouteRequest): Promise<Route>;
}
