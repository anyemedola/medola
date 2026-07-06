import { ParseTripRequestUseCase } from '../../application/use-cases/ParseTripRequestUseCase';
import { PlanTripUseCase } from '../../application/use-cases/PlanTripUseCase';
import { TripPlanResponse } from '../../application/dto/TripPlanResponse';

/** Entry point for "Tell Medola where you're going and what you can spend." */
export class ChatGateway {
  constructor(
    private readonly parseTripRequestUseCase: ParseTripRequestUseCase,
    private readonly planTripUseCase: PlanTripUseCase,
  ) {}

  async handleMessage(userMessage: string): Promise<TripPlanResponse> {
    const request = await this.parseTripRequestUseCase.execute(userMessage);
    return this.planTripUseCase.execute(request);
  }
}
