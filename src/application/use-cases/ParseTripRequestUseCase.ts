import { LlmClient } from '../../domain/ports/LlmClient';
import { TripPlanRequest } from '../dto/TripPlanRequest';

/** Turns "Start with one sentence" free text into a structured TripPlanRequest via the LLM port. */
export class ParseTripRequestUseCase {
  constructor(private readonly llmClient: LlmClient) {}

  async execute(userMessage: string): Promise<TripPlanRequest> {
    throw new Error(
      'Not implemented: prompt llmClient to extract origin, destination, dates, budget, pace and interests.',
    );
  }
}
