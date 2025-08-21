import type { LLM_PROVIDERS_NAME, LlmMessage, LlmResponse } from '../llm.types';

export interface LlmProvider {
    readonly name: LLM_PROVIDERS_NAME;

    sendMessage(messages: LlmMessage[]): Promise<LlmResponse>;

    streamMessages?(messages: LlmMessage[]): AsyncIterable<LlmResponse>;
    countTokens?(messages: LlmMessage[]): Promise<number>;
}
