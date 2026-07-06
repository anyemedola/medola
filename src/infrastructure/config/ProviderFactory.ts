import { RoutesProvider } from '../../domain/ports/RoutesProvider';
import { LocalToolsProvider } from '../../domain/ports/LocalToolsProvider';
import { RoutesProviderAdapter } from '../providers/routing/RoutesProviderAdapter';
import { CuratedLocalToolsRepository } from '../providers/local-tools/CuratedLocalToolsRepository';

/** Factory Method pattern: the composition root asks for a port, this decides which adapter answers it. */
export class ProviderFactory {
  static createRoutesProvider(): RoutesProvider {
    return new RoutesProviderAdapter();
  }

  static createLocalToolsProvider(): LocalToolsProvider {
    return new CuratedLocalToolsRepository();
  }
}
