import { Route } from '../entities/Route';
import { RouteRequest } from './RoutesProvider';

/** Chain of Responsibility contract: each resolver either answers or hands off to setNext(). */
export interface RouteResolver {
  setNext(resolver: RouteResolver): RouteResolver;
  resolve(request: RouteRequest): Promise<Route | null>;
}
