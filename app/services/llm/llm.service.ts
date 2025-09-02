import { LLM_PROVIDERS_NAME, type LlmMessage, type LlmModel, type LlmResponse } from './llm.types';
import type { LlmProvider } from './providers/llm.provider.interface';
import { OpenAIProvider } from './providers/openai.client';

const providers: Partial<Record<LLM_PROVIDERS_NAME, LlmProvider>> = {
    [LLM_PROVIDERS_NAME.OPEN_AI]: OpenAIProvider.getInstance(),
};

class LLMService {
    private static instance: LLMService | null = null;

    private constructor() {}

    static getInstance(): LLMService {
        if (!LLMService.instance) {
            LLMService.instance = new LLMService();
        }
        return LLMService.instance;
    }

    private getProvider(name: LLM_PROVIDERS_NAME): LlmProvider {
        const provider = providers[name];
        if (!provider) {
            throw new Error(`Provider not supported: ${name}`);
        }
        return provider;
    }

    async generateResponse(
        providerName: LLM_PROVIDERS_NAME,
        messages: LlmMessage[],
        model: LlmModel
    ): Promise<LlmResponse> {
        const provider = this.getProvider(providerName);
        return await provider.sendMessage(messages, model);
    }
}

// Singleton
export const llmService = LLMService.getInstance();
export default llmService;
