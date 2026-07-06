import { PlanTripUseCase } from '../../../application/use-cases/PlanTripUseCase';
import { TripPlanRequest } from '../../../application/dto/TripPlanRequest';
import { TripRepository } from '../../../domain/ports/TripRepository';
import { Trip } from '../../../domain/entities/Trip';

export class TripController {
  constructor(
    private readonly planTripUseCase: PlanTripUseCase,
    private readonly tripRepository: TripRepository,
  ) {}

  async planTrip(request: TripPlanRequest) {
    return this.planTripUseCase.execute(request);
  }

  async getTrip(tripId: string): Promise<Trip | null> {
    return this.tripRepository.findById(tripId);
  }
}
