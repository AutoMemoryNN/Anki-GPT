import type { LLM_PROVIDERS_NAME, LlmMessage, LlmModel, LlmResponse } from '../llm.types';

export interface LlmProvider {
    readonly name: LLM_PROVIDERS_NAME;

    sendMessage(messages: LlmMessage[], model: LlmModel): Promise<LlmResponse>;

    streamMessages?(messages: LlmMessage[], model: LlmModel): AsyncIterable<LlmResponse>;
    countTokens?(messages: LlmMessage[], model: LlmModel): Promise<number>;
}
