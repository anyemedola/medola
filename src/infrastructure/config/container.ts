import { env } from './env';
import { ProviderFactory } from './ProviderFactory';
import { AmadeusFlightsAdapter } from '../providers/flights/AmadeusFlightsAdapter';
import { BookingStaysAdapter } from '../providers/stays/BookingStaysAdapter';
import { GooglePlacesExperiencesAdapter } from '../providers/experiences/GooglePlacesExperiencesAdapter';
import { InMemoryTripRepository } from '../persistence/InMemoryTripRepository';
import { AnthropicLlmAdapter } from '../ai/AnthropicLlmAdapter';
import { BudgetService } from '../../application/services/BudgetService';
import { ItineraryService } from '../../application/services/ItineraryService';
import { RoutingService } from '../../application/services/RoutingService';
import { TripPlanningFacade } from '../../application/services/TripPlanningFacade';
import { PlanTripUseCase } from '../../application/use-cases/PlanTripUseCase';
import { AdjustBudgetUseCase } from '../../application/use-cases/AdjustBudgetUseCase';
import { ParseTripRequestUseCase } from '../../application/use-cases/ParseTripRequestUseCase';
import { ProportionalRebalanceStrategy } from '../../domain/services/strategies/ProportionalRebalanceStrategy';
import { CheapestScoringStrategy } from '../../domain/services/strategies/CheapestScoringStrategy';
import { FastestScoringStrategy } from '../../domain/services/strategies/FastestScoringStrategy';
import { BestValueScoringStrategy } from '../../domain/services/strategies/BestValueScoringStrategy';

/** Composition root: the only place in the codebase that wires adapters into ports. */
const flightsProvider = new AmadeusFlightsAdapter(env.amadeusApiKey);
const staysProvider = new BookingStaysAdapter(env.bookingApiKey);
const experiencesProvider = new GooglePlacesExperiencesAdapter(env.googlePlacesApiKey);
const routesProvider = ProviderFactory.createRoutesProvider();
const tripRepository = new InMemoryTripRepository();
const llmClient = new AnthropicLlmAdapter(env.anthropicApiKey);

const budgetService = new BudgetService(new ProportionalRebalanceStrategy());
const itineraryService = new ItineraryService(experiencesProvider);
const routingService = new RoutingService(routesProvider);

const scoringStrategies = [new CheapestScoringStrategy(), new FastestScoringStrategy(), new BestValueScoringStrategy()];

const tripPlanningFacade = new TripPlanningFacade(
  flightsProvider,
  staysProvider,
  routingService,
  budgetService,
  itineraryService,
  scoringStrategies,
);

export const container = {
  planTripUseCase: new PlanTripUseCase(tripPlanningFacade, tripRepository),
  adjustBudgetUseCase: new AdjustBudgetUseCase(tripRepository, budgetService),
  parseTripRequestUseCase: new ParseTripRequestUseCase(llmClient),
  tripRepository,
};
