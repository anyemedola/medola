import { LlmClient } from '../../domain/ports/LlmClient';

/** Adapter around the Anthropic Messages API — the model powering the conversational entry point. */
export class AnthropicLlmAdapter implements LlmClient {
  constructor(
    private readonly apiKey: string,
    private readonly model: string = 'claude-sonnet-5',
  ) {}

  async complete(prompt: string, context?: Record<string, unknown>): Promise<string> {
    throw new Error('Not implemented: call the Anthropic Messages API with prompt + context, return the text.');
  }
}
