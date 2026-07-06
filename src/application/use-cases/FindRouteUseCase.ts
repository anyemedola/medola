import { RoutingService } from '../services/RoutingService';
import { GeoLocation } from '../../domain/value-objects/GeoLocation';
import { Route } from '../../domain/entities/Route';

export class FindRouteUseCase {
  constructor(private readonly routingService: RoutingService) {}

  async execute(origin: GeoLocation, destination: GeoLocation, date: Date): Promise<Route> {
    return this.routingService.planLeg(origin, destination, date);
  }
}
