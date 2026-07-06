import { RouteResolver } from '../../../../domain/ports/RouteResolver';
import { RouteRequest } from '../../../../domain/ports/RoutesProvider';
import { Route } from '../../../../domain/entities/Route';

/** Template Method + Chain of Responsibility: subclasses only implement tryResolve(). */
export abstract class BaseRouteResolver implements RouteResolver {
  private next?: RouteResolver;

  setNext(resolver: RouteResolver): RouteResolver {
    this.next = resolver;
    return resolver;
  }

  async resolve(request: RouteRequest): Promise<Route | null> {
    const result = await this.tryResolve(request);
    if (result) {
      return result;
    }
    return this.next ? this.next.resolve(request) : null;
  }

  protected abstract tryResolve(request: RouteRequest): Promise<Route | null>;
}
