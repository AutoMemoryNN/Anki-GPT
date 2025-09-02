import OpenAI from 'openai';
import { LLM_PROVIDERS_NAME, type LlmMessage, type LlmModel, type LlmResponse } from '../llm.types';
import type { LlmProvider } from './llm.provider.interface';

export class OpenAIProvider implements LlmProvider {
    readonly name = LLM_PROVIDERS_NAME.OPEN_AI;
    private static instance: OpenAIProvider | null = null;
    private client: OpenAI;

    private constructor() {
        this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }

    static getInstance(): OpenAIProvider {
        if (!OpenAIProvider.instance) {
            OpenAIProvider.instance = new OpenAIProvider();
        }
        return OpenAIProvider.instance;
    }

    async sendMessage(_messages: LlmMessage[], model: LlmModel): Promise<LlmResponse> {
        const response = await this.client.responses.create({
            model: model,
            instructions: 'solo di hola',
            input: 'hola',
        });

        console.log(response);

        return {
            text: '',
        };
    }
}
