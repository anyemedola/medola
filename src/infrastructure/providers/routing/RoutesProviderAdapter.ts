import { RoutesProvider, RouteRequest } from '../../../domain/ports/RoutesProvider';
import { RouteResolver } from '../../../domain/ports/RouteResolver';
import { Route } from '../../../domain/entities/Route';
import { NoRouteFoundError } from '../../../domain/errors/DomainErrors';
import { OfficialTransitResolver } from './resolvers/OfficialTransitResolver';
import { RegionalOperatorResolver } from './resolvers/RegionalOperatorResolver';
import { LocalKnowledgeResolver } from './resolvers/LocalKnowledgeResolver';
import { SplitCharterResolver } from './resolvers/SplitCharterResolver';

/**
 * Adapter that RoutingService depends on, hiding a Chain of Responsibility of resolvers:
 * official transit -> regional operator -> curated local knowledge -> split charter.
 * This is the concrete answer to "'No routes found' is not an answer."
 */
export class RoutesProviderAdapter implements RoutesProvider {
  private readonly chain: RouteResolver;

  constructor() {
    const official = new OfficialTransitResolver();
    const regional = new RegionalOperatorResolver();
    const local = new LocalKnowledgeResolver();
    const charter = new SplitCharterResolver();

    official.setNext(regional).setNext(local).setNext(charter);
    this.chain = official;
  }

  async findRoute(request: RouteRequest): Promise<Route> {
    const route = await this.chain.resolve(request);
    if (!route) {
      throw new NoRouteFoundError(request.origin.label, request.destination.label);
    }
    return route;
  }
}
