import { TripPlanningFacade } from '../services/TripPlanningFacade';
import { TripRepository } from '../../domain/ports/TripRepository';
import { TripPlanRequest } from '../dto/TripPlanRequest';
import { TripPlanResponse } from '../dto/TripPlanResponse';

export class PlanTripUseCase {
  constructor(
    private readonly facade: TripPlanningFacade,
    private readonly tripRepository: TripRepository,
  ) {}

  async execute(request: TripPlanRequest): Promise<TripPlanResponse> {
    const response = await this.facade.planTrip(request);
    await this.tripRepository.save(response.trip);
    return response;
  }
}
