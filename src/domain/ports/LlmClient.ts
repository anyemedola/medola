/** Port around whichever LLM powers the conversational layer (see infrastructure/ai). */
export interface LlmClient {
  complete(prompt: string, context?: Record<string, unknown>): Promise<string>;
}
